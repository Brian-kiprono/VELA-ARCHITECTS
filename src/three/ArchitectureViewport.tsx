import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  applyFinishToModel,
  buildArchitecturalModel,
  type ArchitecturalPartMeta,
  type BuiltModelResult,
  type FloorFilter,
  type MaterialFinishId,
  type ModelPresetId,
  type RenderMode,
} from './ArchitectureModels';
import { prefersReducedMotion } from '../utils/security';

export type CameraPreset = 'hero' | 'top' | 'elevation' | 'axon';
export type LightingMood = 'daylight' | 'twilight' | 'gallery';

export interface ArchitectureViewportProps {
  preset: ModelPresetId;
  finish: MaterialFinishId;
  renderMode: RenderMode;
  floorFilter: FloorFilter;
  explodeAmount: number; // 0 to 1
  cameraType: 'perspective' | 'orthographic';
  cameraPreset: CameraPreset;
  cameraTrigger: number;
  lightingMood: LightingMood;
  selectedPart: ArchitecturalPartMeta | null;
  onSelectPart: (meta: ArchitecturalPartMeta | null) => void;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _mouse = new THREE.Vector2();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3(0, 1.4, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export const ArchitectureViewport: React.FC<ArchitectureViewportProps> = ({
  preset,
  finish,
  renderMode,
  floorFilter,
  explodeAmount,
  cameraType,
  cameraPreset,
  cameraTrigger,
  lightingMood,
  onSelectPart,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Mutable state refs so React UI changes never tear down the WebGL context
  const stateRef = useRef({
    preset,
    finish,
    renderMode,
    floorFilter,
    explodeAmount,
    cameraType,
    lightingMood,
    currentExplode: explodeAmount,
    camTransitionActive: false,
    onSelectPart,
  });

  stateRef.current.finish = finish;
  stateRef.current.renderMode = renderMode;
  stateRef.current.floorFilter = floorFilter;
  stateRef.current.explodeAmount = explodeAmount;
  stateRef.current.lightingMood = lightingMood;
  stateRef.current.onSelectPart = onSelectPart;

  const sceneApiRef = useRef<{
    rebuildModel: (nextPreset: ModelPresetId) => void;
    updateMaterials: () => void;
    updateLighting: (mood: LightingMood) => void;
    switchCameraType: (type: 'perspective' | 'orthographic') => void;
    applyCameraPreset: (p: CameraPreset) => void;
    requestRender: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!checkWebGLSupport()) {
      setWebglError('WebGL is unavailable in this browser environment.');
      return;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    const reducedMotion = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError('Unable to initialize 3D WebGL context.');
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xebe7de);
    scene.fog = new THREE.FogExp2(0xebe7de, 0.018);

    // Procedural Studio Environment Reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Cameras
    const perspCamera = new THREE.PerspectiveCamera(42, width / height, 0.1, 140);
    perspCamera.position.set(11.5, 6.2, 12.5);

    const frustum = 11;
    const aspect = width / height;
    const orthoCamera = new THREE.OrthographicCamera(
      (-frustum * aspect) / 2,
      (frustum * aspect) / 2,
      frustum / 2,
      -frustum / 2,
      0.1,
      140
    );
    orthoCamera.position.copy(perspCamera.position);

    let activeCamera: THREE.PerspectiveCamera | THREE.OrthographicCamera =
      stateRef.current.cameraType === 'orthographic' ? orthoCamera : perspCamera;

    const controls = new OrbitControls(activeCamera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl && !reducedMotion;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4.5;
    controls.maxDistance = 32;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.target.set(0, 1.4, 0);
    controls.update();

    // 3-Point Studio Lighting + Hemisphere Fill
    const hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0x8d8578, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.65);
    keyLight.position.set(12, 18, 10);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    const d = 11;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc9dcf5, 0.65);
    rimLight.position.set(-10, 8, -12);
    scene.add(rimLight);

    // Architectural Datum Ground Grid & Contact Shadow Plane
    const groundGeo = new THREE.CircleGeometry(36, 48);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xe5e1d7,
      roughness: 0.92,
      metalness: 0.02,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.y = -0.03;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    const gridHelper = new THREE.GridHelper(28, 28, 0x1c3d6e, 0xcac4b8);
    gridHelper.position.y = -0.01;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.35;
    scene.add(gridHelper);

    let currentModel: BuiltModelResult | null = null;
    let selectedMesh: THREE.Mesh | null = null;

    function disposeCurrentModel() {
      if (!currentModel) return;
      scene.remove(currentModel.group);
      for (const item of currentModel.disposables) {
        item.dispose();
      }
      currentModel = null;
      selectedMesh = null;
    }

    function applyLayerAndExplosion(deltaYFactor: number) {
      if (!currentModel) return;
      const filter = stateRef.current.floorFilter;
      for (const mesh of currentModel.clickables) {
        const meta = mesh.userData.archMeta as ArchitecturalPartMeta | undefined;
        if (!meta) continue;
        mesh.position.y = meta.baseY + meta.explodeDeltaY * deltaYFactor;
        mesh.visible = filter === 'all' || meta.layer === filter;
      }
      for (const wire of currentModel.wireOverlays) {
        wire.visible =
          stateRef.current.renderMode === 'xray' || stateRef.current.renderMode === 'wireframe';
      }
    }

    function rebuildModel(nextPreset: ModelPresetId) {
      disposeCurrentModel();
      currentModel = buildArchitecturalModel(nextPreset, stateRef.current.finish, isSoftwareGl);
      applyFinishToModel(
        currentModel.primaryMaterials,
        stateRef.current.finish,
        stateRef.current.renderMode
      );
      scene.add(currentModel.group);
      applyLayerAndExplosion(stateRef.current.currentExplode);
      stateRef.current.onSelectPart(null);
      requestRender();
    }

    function updateLighting(mood: LightingMood) {
      if (mood === 'daylight') {
        scene.background = new THREE.Color(0xebe7de);
        (scene.fog as THREE.FogExp2).color.setHex(0xebe7de);
        groundMat.color.setHex(0xe5e1d7);
        keyLight.color.setHex(0xfff4e0);
        keyLight.intensity = 1.65;
        keyLight.position.set(12, 18, 10);
        hemiLight.intensity = 0.72;
        rimLight.intensity = 0.65;
      } else if (mood === 'twilight') {
        scene.background = new THREE.Color(0x1b2230);
        (scene.fog as THREE.FogExp2).color.setHex(0x1b2230);
        groundMat.color.setHex(0x171c26);
        keyLight.color.setHex(0xffc994);
        keyLight.intensity = 1.35;
        keyLight.position.set(-14, 7, 11);
        hemiLight.intensity = 0.45;
        rimLight.intensity = 0.95;
      } else {
        scene.background = new THREE.Color(0x141413);
        (scene.fog as THREE.FogExp2).color.setHex(0x141413);
        groundMat.color.setHex(0x1a1a18);
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 2.0;
        keyLight.position.set(5, 22, 6);
        hemiLight.intensity = 0.35;
        rimLight.intensity = 0.8;
      }
      requestRender();
    }

    // Coalesced On-Demand Render Scheduler + Software WebGL Pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed || renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        // Smooth explode damping
        const targetExplode = stateRef.current.explodeAmount;
        if (Math.abs(stateRef.current.currentExplode - targetExplode) > 0.002) {
          stateRef.current.currentExplode = reducedMotion
            ? targetExplode
            : THREE.MathUtils.damp(stateRef.current.currentExplode, targetExplode, 8, delta);
          applyLayerAndExplosion(stateRef.current.currentExplode);
          renderDirty = true;
        } else if (stateRef.current.currentExplode !== targetExplode) {
          stateRef.current.currentExplode = targetExplode;
          applyLayerAndExplosion(targetExplode);
        }

        // Smooth camera preset transition
        if (stateRef.current.camTransitionActive) {
          if (reducedMotion) {
            activeCamera.position.copy(_targetCamPos);
            controls.target.copy(_targetLookAt);
            stateRef.current.camTransitionActive = false;
          } else {
            activeCamera.position.x = THREE.MathUtils.damp(
              activeCamera.position.x,
              _targetCamPos.x,
              7,
              delta
            );
            activeCamera.position.y = THREE.MathUtils.damp(
              activeCamera.position.y,
              _targetCamPos.y,
              7,
              delta
            );
            activeCamera.position.z = THREE.MathUtils.damp(
              activeCamera.position.z,
              _targetCamPos.z,
              7,
              delta
            );
            controls.target.lerp(_targetLookAt, 1 - Math.exp(-7 * delta));
            if (activeCamera.position.distanceTo(_targetCamPos) < 0.05) {
              activeCamera.position.copy(_targetCamPos);
              controls.target.copy(_targetLookAt);
              stateRef.current.camTransitionActive = false;
            } else {
              renderDirty = true;
            }
          }
        }

        const dampingMoved = controls.update();
        if (dampingMoved && controls.enableDamping) {
          renderDirty = true;
        }

        renderer.render(scene, activeCamera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    // Raycasting for architectural component inspection
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerDownPos = { x: 0, y: 0 };
    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6 || !currentModel) return; // Ignore orbit drags

      const rect = renderer.domElement.getBoundingClientRect();
      _mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_mouse, activeCamera);
      const visibleClickables = currentModel.clickables.filter((m) => m.visible);
      const hits = raycaster.intersectObjects(visibleClickables, false);

      if (selectedMesh && selectedMesh.material instanceof THREE.MeshStandardMaterial) {
        selectedMesh.material.emissive?.setHex(0x000000);
      }

      if (hits.length > 0 && hits[0].object instanceof THREE.Mesh) {
        const hitMesh = hits[0].object;
        selectedMesh = hitMesh;
        const meta = hitMesh.userData.archMeta as ArchitecturalPartMeta | undefined;
        if (hitMesh.material instanceof THREE.MeshStandardMaterial && hitMesh.material.emissive) {
          hitMesh.material.emissive.setHex(0x1c3d6e);
          hitMesh.material.emissiveIntensity = 0.25;
        }
        stateRef.current.onSelectPart(meta ?? null);
      } else {
        selectedMesh = null;
        stateRef.current.onSelectPart(null);
      }
      requestRender();
    };

    const onControlsStart = () => {
      stateRef.current.camTransitionActive = false;
    };

    const onControlsChange = () => {
      requestRender();
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      const asp = w / h;

      perspCamera.aspect = asp;
      perspCamera.updateProjectionMatrix();

      orthoCamera.left = (-frustum * asp) / 2;
      orthoCamera.right = (frustum * asp) / 2;
      orthoCamera.top = frustum / 2;
      orthoCamera.bottom = -frustum / 2;
      orthoCamera.updateProjectionMatrix();

      renderer.setSize(w, h);
      requestRender();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };

    const onContextRestored = () => {
      setContextLost(false);
      requestRender();
    };

    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('change', onControlsChange);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('resize', onResize);

    // Initialize model & compile shaders once
    rebuildModel(stateRef.current.preset);
    updateLighting(stateRef.current.lightingMood);
    if (!isSoftwareGl) {
      renderer.compile(scene, activeCamera);
    }
    requestRender();

    sceneApiRef.current = {
      rebuildModel,
      updateMaterials: () => {
        if (!currentModel) return;
        applyFinishToModel(
          currentModel.primaryMaterials,
          stateRef.current.finish,
          stateRef.current.renderMode
        );
        applyLayerAndExplosion(stateRef.current.currentExplode);
        requestRender();
      },
      updateLighting,
      switchCameraType: (type) => {
        const prevPos = activeCamera.position.clone();
        const prevTarget = controls.target.clone();
        activeCamera = type === 'orthographic' ? orthoCamera : perspCamera;
        activeCamera.position.copy(prevPos);
        controls.object = activeCamera;
        controls.target.copy(prevTarget);
        controls.update();
        requestRender();
      },
      applyCameraPreset: (p) => {
        if (p === 'hero') {
          _targetCamPos.set(11.5, 6.2, 12.5);
          _targetLookAt.set(0, 1.5, 0);
        } else if (p === 'top') {
          _targetCamPos.set(0.01, 21, 0.01);
          _targetLookAt.set(0, 0, 0);
        } else if (p === 'elevation') {
          _targetCamPos.set(0, 3.2, 16.5);
          _targetLookAt.set(0, 2.0, 0);
        } else {
          _targetCamPos.set(13, 10, 13);
          _targetLookAt.set(0, 1.8, 0);
        }
        stateRef.current.camTransitionActive = true;
        requestRender();
      },
      requestRender,
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('change', onControlsChange);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('resize', onResize);

      disposeCurrentModel();
      groundGeo.dispose();
      groundMat.dispose();
      gridHelper.geometry.dispose();
      (gridHelper.material as THREE.Material).dispose();
      envTarget.dispose();
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneApiRef.current = null;
    };
  }, []);

  // React prop synchronization
  useEffect(() => {
    if (stateRef.current.preset !== preset) {
      stateRef.current.preset = preset;
      sceneApiRef.current?.rebuildModel(preset);
    }
  }, [preset]);

  useEffect(() => {
    sceneApiRef.current?.updateMaterials();
  }, [finish, renderMode, floorFilter]);

  useEffect(() => {
    sceneApiRef.current?.requestRender();
  }, [explodeAmount]);

  useEffect(() => {
    if (stateRef.current.cameraType !== cameraType) {
      stateRef.current.cameraType = cameraType;
      sceneApiRef.current?.switchCameraType(cameraType);
    }
  }, [cameraType]);

  useEffect(() => {
    sceneApiRef.current?.updateLighting(lightingMood);
  }, [lightingMood]);

  useEffect(() => {
    if (cameraTrigger > 0) {
      sceneApiRef.current?.applyCameraPreset(cameraPreset);
    }
  }, [cameraPreset, cameraTrigger]);

  if (webglError || contextLost) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EAE6DD] text-[#141413] p-8 text-center">
        <p className="font-display text-2xl">
          {contextLost ? '3D Graphics Context Suspended' : 'Interactive 3D Fallback Active'}
        </p>
        <p className="mt-2 max-w-md text-sm text-[#5C5953]">
          {webglError ??
            'Your browser suspended WebGL rendering. Switch to Floor Plans & Technical Drawings for full vector inspection.'}
        </p>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};
