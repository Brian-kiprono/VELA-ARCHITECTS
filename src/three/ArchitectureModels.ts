import * as THREE from 'three';

export type ModelPresetId = 'solis-pavilion' | 'vortex-tower' | 'kuroshio-forum';
export type MaterialFinishId = 'chalk-concrete' | 'brushed-aluminum' | 'warm-travertine' | 'dark-basalt';
export type RenderMode = 'shaded' | 'wireframe' | 'xray';
export type FloorFilter = 'all' | 'plinth' | 'level1' | 'level2' | 'roof';

export interface ArchitecturalPartMeta {
  id: string;
  title: string;
  layer: Exclude<FloorFilter, 'all'>;
  spec: string;
  baseY: number;
  explodeDeltaY: number;
}

export interface BuiltModelResult {
  group: THREE.Group;
  clickables: THREE.Mesh[];
  primaryMaterials: THREE.MeshStandardMaterial[];
  glassMaterials: THREE.MeshPhysicalMaterial[];
  accentMaterials: THREE.MeshStandardMaterial[];
  wireOverlays: THREE.LineSegments[];
  disposables: Array<{ dispose: () => void }>;
}

const FINISH_PALETTE: Record<
  MaterialFinishId,
  { color: number; roughness: number; metalness: number }
> = {
  'chalk-concrete': { color: 0xedeae2, roughness: 0.72, metalness: 0.04 },
  'brushed-aluminum': { color: 0xc5cad0, roughness: 0.28, metalness: 0.85 },
  'warm-travertine': { color: 0xd9cdb8, roughness: 0.68, metalness: 0.05 },
  'dark-basalt': { color: 0x2c2e30, roughness: 0.62, metalness: 0.14 },
};

export function applyFinishToModel(
  materials: THREE.MeshStandardMaterial[],
  finish: MaterialFinishId,
  renderMode: RenderMode
): void {
  const spec = FINISH_PALETTE[finish];
  for (const mat of materials) {
    mat.color.setHex(spec.color);
    mat.roughness = spec.roughness;
    mat.metalness = spec.metalness;
    mat.wireframe = renderMode === 'wireframe';
    if (renderMode === 'xray') {
      mat.transparent = true;
      mat.opacity = 0.34;
      mat.depthWrite = false;
    } else {
      mat.transparent = false;
      mat.opacity = 1;
      mat.depthWrite = true;
    }
    mat.needsUpdate = true;
  }
}

function createCurvedPlanShape(rx: number, rz: number, pinch = 0.22): THREE.Shape {
  const shape = new THREE.Shape();
  const segments = 48;
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    const mod = 1 + pinch * Math.sin(t * 2) + 0.08 * Math.cos(t * 3);
    const x = Math.cos(t) * rx * mod;
    const y = Math.sin(t) * rz * (1 - 0.12 * Math.cos(t * 2));
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function registerPart(
  mesh: THREE.Mesh,
  meta: ArchitecturalPartMeta,
  clickables: THREE.Mesh[],
  wireOverlays: THREE.LineSegments[],
  disposables: Array<{ dispose: () => void }>,
  addWireOverlay = true
): void {
  mesh.position.y = meta.baseY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.layers.enable(1);
  mesh.userData.archMeta = meta;
  clickables.push(mesh);

  if (addWireOverlay) {
    const edges = new THREE.EdgesGeometry(mesh.geometry, 24);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x1c3d6e,
      transparent: true,
      opacity: 0.25,
    });
    const wire = new THREE.LineSegments(edges, lineMat);
    wire.visible = false;
    mesh.add(wire);
    wireOverlays.push(wire);
    disposables.push(edges, lineMat);
  }
}

export function buildArchitecturalModel(
  preset: ModelPresetId,
  finish: MaterialFinishId,
  isSoftwareGl: boolean
): BuiltModelResult {
  const group = new THREE.Group();
  const clickables: THREE.Mesh[] = [];
  const primaryMaterials: THREE.MeshStandardMaterial[] = [];
  const glassMaterials: THREE.MeshPhysicalMaterial[] = [];
  const accentMaterials: THREE.MeshStandardMaterial[] = [];
  const wireOverlays: THREE.LineSegments[] = [];
  const disposables: Array<{ dispose: () => void }> = [];

  const finishSpec = FINISH_PALETTE[finish];

  const primaryMat = new THREE.MeshStandardMaterial({
    color: finishSpec.color,
    roughness: finishSpec.roughness,
    metalness: finishSpec.metalness,
  });
  primaryMaterials.push(primaryMat);
  disposables.push(primaryMat);

  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x262625,
    roughness: 0.78,
    metalness: 0.08,
  });
  accentMaterials.push(plinthMat);
  disposables.push(plinthMat);

  const timberRibMat = new THREE.MeshStandardMaterial({
    color: 0xa6835a,
    roughness: 0.56,
    metalness: 0.06,
  });
  accentMaterials.push(timberRibMat);
  disposables.push(timberRibMat);

  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x1c3d6e,
    roughness: 0.08,
    metalness: 0.1,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.78,
  });
  disposables.push(waterMat);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd9e4,
    roughness: 0.08,
    metalness: 0.05,
    transmission: isSoftwareGl ? 0 : 0.72,
    transparent: true,
    opacity: isSoftwareGl ? 0.38 : 0.88,
    ior: 1.5,
    thickness: 0.4,
    depthWrite: false,
  });
  glassMaterials.push(glassMat);
  disposables.push(glassMat);

  if (preset === 'solis-pavilion') {
    // 1. Basalt Plinth
    const plinthShape = createCurvedPlanShape(7.2, 4.4, 0.14);
    const plinthGeo = new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.35,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    plinthGeo.rotateX(-Math.PI / 2);
    const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
    registerPart(
      plinthMesh,
      {
        id: 'solis-plinth',
        title: 'Basalt Civic Plinth',
        layer: 'plinth',
        spec: 'Flamed Eifel basalt datum platform (+0.00m)',
        baseY: 0,
        explodeDeltaY: -1.4,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(plinthMesh);
    disposables.push(plinthGeo);

    // 2. Reflecting Water Basin
    const basinGeo = new THREE.BoxGeometry(10.5, 0.08, 4.2);
    const basinMesh = new THREE.Mesh(basinGeo, waterMat);
    basinMesh.position.set(0.6, 0.06, 2.8);
    basinMesh.receiveShadow = true;
    basinMesh.userData.archMeta = {
      id: 'solis-basin',
      title: 'Reflecting Water Court',
      layer: 'plinth',
      spec: 'Still black granite basin amplifying twilight gallery reflections',
      baseY: 0.06,
      explodeDeltaY: -1.8,
    } satisfies ArchitecturalPartMeta;
    group.add(basinMesh);
    disposables.push(basinGeo);

    // 3. Level 01 Gallery Floor & Curved Curtain Wall
    const floorShape = createCurvedPlanShape(5.4, 3.1, 0.2);
    const floorGeo = new THREE.ExtrudeGeometry(floorShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    });
    floorGeo.rotateX(-Math.PI / 2);
    const floorMesh = new THREE.Mesh(floorGeo, primaryMat);
    registerPart(
      floorMesh,
      {
        id: 'solis-l1-slab',
        title: 'Main Gallery Deck',
        layer: 'level1',
        spec: 'Honed terrazzo exhibition floor (+0.45m datum)',
        baseY: 0.42,
        explodeDeltaY: 0.2,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(floorMesh);
    disposables.push(floorGeo);

    const glassShape = createCurvedPlanShape(4.8, 2.75, 0.2);
    const glassGeo = new THREE.ExtrudeGeometry(glassShape, {
      depth: 2.35,
      bevelEnabled: false,
    });
    glassGeo.rotateX(-Math.PI / 2);
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.renderOrder = 2;
    registerPart(
      glassMesh,
      {
        id: 'solis-curtain-wall',
        title: 'Low-Iron Acoustic Curtain Wall',
        layer: 'level1',
        spec: 'Double-curved structural glazing enclosing the primary foyer',
        baseY: 0.66,
        explodeDeltaY: 1.4,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(glassMesh);
    disposables.push(glassGeo);

    // 4. Sculptural Acoustic Core Piers (LatheGeometry)
    const pierPts = [
      new THREE.Vector2(0.45, 0),
      new THREE.Vector2(0.85, 0.6),
      new THREE.Vector2(0.55, 1.5),
      new THREE.Vector2(0.95, 2.4),
      new THREE.Vector2(1.15, 2.8),
    ];
    const pierGeo = new THREE.LatheGeometry(pierPts, 28);
    const pierLeft = new THREE.Mesh(pierGeo, primaryMat);
    pierLeft.position.set(-2.2, 0.66, -0.2);
    registerPart(
      pierLeft,
      {
        id: 'solis-pier-west',
        title: 'West Compression Pier',
        layer: 'level1',
        spec: 'Sculpted post-tensioned concrete core anchoring roof shell',
        baseY: 0.66,
        explodeDeltaY: 1.0,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(pierLeft);

    const pierRight = new THREE.Mesh(pierGeo, timberRibMat);
    pierRight.position.set(2.1, 0.66, 0.15);
    registerPart(
      pierRight,
      {
        id: 'solis-pier-east',
        title: 'Acoustic Timber Core',
        layer: 'level1',
        spec: 'Laminated oak acoustic chamber pier & circulation core',
        baseY: 0.66,
        explodeDeltaY: 1.0,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(pierRight);
    disposables.push(pierGeo);

    // 5. Level 02 Cantilevered Mezzanine
    const mezzShape = createCurvedPlanShape(3.5, 1.65, 0.18);
    const mezzGeo = new THREE.ExtrudeGeometry(mezzShape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.05,
      bevelSegments: 2,
    });
    mezzGeo.rotateX(-Math.PI / 2);
    const mezzMesh = new THREE.Mesh(mezzGeo, timberRibMat);
    mezzMesh.position.set(-0.3, 2.15, -0.2);
    registerPart(
      mezzMesh,
      {
        id: 'solis-mezzanine',
        title: 'Mezzanine Reading Ribbon',
        layer: 'level2',
        spec: 'Suspended gallery deck (+5.40m) overlooking reflecting court',
        baseY: 2.15,
        explodeDeltaY: 2.8,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(mezzMesh);
    disposables.push(mezzGeo);

    // 6. Primary Sweeping Cantilever Roof Shell + Secondary Ribbon
    const roofShape = createCurvedPlanShape(6.8, 3.6, 0.25);
    const roofGeo = new THREE.ExtrudeGeometry(roofShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.22,
      bevelSegments: 4,
    });
    roofGeo.rotateX(-Math.PI / 2);
    const roofMesh = new THREE.Mesh(roofGeo, primaryMat);
    roofMesh.rotation.z = -0.045;
    registerPart(
      roofMesh,
      {
        id: 'solis-roof-shell',
        title: 'Primary Cantilever Shell',
        layer: 'roof',
        spec: '24.5m post-tensioned UHPC roof canopy tapering to 140mm eaves',
        baseY: 3.15,
        explodeDeltaY: 4.5,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(roofMesh);
    disposables.push(roofGeo);

    // Sweeping Ribbon Arch (TubeGeometry)
    const ribbonCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6.2, 0.0, 1.4),
      new THREE.Vector3(-3.0, 2.2, 1.8),
      new THREE.Vector3(0.4, 3.65, 0.6),
      new THREE.Vector3(4.2, 3.45, -0.8),
      new THREE.Vector3(6.8, 2.75, -1.6),
    ]);
    const ribbonGeo = new THREE.TubeGeometry(ribbonCurve, 44, 0.28, 12, false);
    ribbonGeo.scale(1, 0.42, 1.8);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, primaryMat);
    registerPart(
      ribbonMesh,
      {
        id: 'solis-ribbon-arch',
        title: 'Continuous Tension Ribbon',
        layer: 'roof',
        spec: 'Sweeping structural arch binding plaza approach to upper canopy',
        baseY: 0.25,
        explodeDeltaY: 5.2,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(ribbonMesh);
    disposables.push(ribbonGeo);
  } else if (preset === 'vortex-tower') {
    // 1. Podium Plinth
    const podiumShape = createCurvedPlanShape(5.2, 4.4, 0.18);
    const podiumGeo = new THREE.ExtrudeGeometry(podiumShape, {
      depth: 0.55,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    podiumGeo.rotateX(-Math.PI / 2);
    const podiumMesh = new THREE.Mesh(podiumGeo, plinthMat);
    registerPart(
      podiumMesh,
      {
        id: 'vortex-podium',
        title: 'Botanical Urban Podium',
        layer: 'plinth',
        spec: 'Terraced stone base integrating public civic plaza & water court',
        baseY: 0,
        explodeDeltaY: -1.2,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(podiumMesh);
    disposables.push(podiumGeo);

    // 2. Central Structural Core
    const coreGeo = new THREE.CylinderGeometry(1.1, 1.35, 7.6, 24);
    const coreMesh = new THREE.Mesh(coreGeo, timberRibMat);
    registerPart(
      coreMesh,
      {
        id: 'vortex-core',
        title: 'Offset Structural Spine',
        layer: 'level1',
        spec: 'Reinforced concrete vertical circulation & lateral wind core',
        baseY: 4.1,
        explodeDeltaY: 0.6,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(coreMesh);
    disposables.push(coreGeo);

    // 3. Stratified Twisting Floor Plates (8 tiered slabs across level1, level2, roof)
    const slabGeo = new THREE.ExtrudeGeometry(createCurvedPlanShape(3.1, 2.35, 0.22), {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    slabGeo.rotateX(-Math.PI / 2);
    disposables.push(slabGeo);

    const glassTierGeo = new THREE.CylinderGeometry(2.15, 2.2, 0.68, 28);
    disposables.push(glassTierGeo);

    for (let i = 0; i < 8; i++) {
      const y = 0.75 + i * 0.9;
      const layer: Exclude<FloorFilter, 'all'> = i < 4 ? 'level1' : i < 7 ? 'level2' : 'roof';
      const slab = new THREE.Mesh(slabGeo, primaryMat);
      slab.rotation.y = i * 0.22;
      slab.scale.setScalar(1 - i * 0.03);
      registerPart(
        slab,
        {
          id: `vortex-slab-${i + 1}`,
          title: `Parametric Terrace Level ${String(i + 1).padStart(2, '0')}`,
          layer,
          spec: `Shifting GFRC slab overhang (${(1.8 + (i % 3) * 0.8).toFixed(1)}m shading depth)`,
          baseY: y,
          explodeDeltaY: i * 0.55,
        },
        clickables,
        wireOverlays,
        disposables
      );
      group.add(slab);

      if (i < 7) {
        const glass = new THREE.Mesh(glassTierGeo, glassMat);
        glass.renderOrder = 2;
        glass.scale.setScalar(1 - i * 0.03);
        registerPart(
          glass,
          {
            id: `vortex-glass-${i + 1}`,
            title: `Recessed Glazing Tier ${String(i + 1).padStart(2, '0')}`,
            layer,
            spec: 'Spectrally selective tropical curtain wall envelope',
            baseY: y + 0.48,
            explodeDeltaY: i * 0.55 + 0.25,
          },
          clickables,
          wireOverlays,
          disposables,
          false
        );
        group.add(glass);
      }
    }

    // 4. Sculptural Crown Canopy
    const crownGeo = new THREE.ExtrudeGeometry(createCurvedPlanShape(2.9, 1.9, 0.28), {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.14,
      bevelSegments: 3,
    });
    crownGeo.rotateX(-Math.PI / 2);
    const crownMesh = new THREE.Mesh(crownGeo, primaryMat);
    crownMesh.rotation.y = 1.6;
    crownMesh.rotation.x = 0.08;
    registerPart(
      crownMesh,
      {
        id: 'vortex-crown',
        title: 'Sky Atrium Crown Shell',
        layer: 'roof',
        spec: 'Top-level solar pergola and rainwater harvesting canopy',
        baseY: 7.95,
        explodeDeltaY: 4.8,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(crownMesh);
    disposables.push(crownGeo);
  } else {
    // KUROSHIO MARITIME FORUM
    // 1. Tidal Quay Plinth
    const quayGeo = new THREE.BoxGeometry(13.5, 0.45, 7.6);
    const quayMesh = new THREE.Mesh(quayGeo, plinthMat);
    registerPart(
      quayMesh,
      {
        id: 'kuroshio-quay',
        title: 'Coastal Basalt Quay',
        layer: 'plinth',
        spec: 'Stepped split-face basalt quay set at tidal datum +3.4m',
        baseY: 0.22,
        explodeDeltaY: -1.4,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(quayMesh);
    disposables.push(quayGeo);

    // 2. Tidal Reflecting Pool
    const seaGeo = new THREE.BoxGeometry(13.2, 0.12, 3.2);
    const seaMesh = new THREE.Mesh(seaGeo, waterMat);
    seaMesh.position.set(0, 0.44, 2.0);
    seaMesh.receiveShadow = true;
    seaMesh.userData.archMeta = {
      id: 'kuroshio-pool',
      title: 'Tidal Reflection Basin',
      layer: 'plinth',
      spec: 'Shallow seawater court cooling coastal air flows',
      baseY: 0.44,
      explodeDeltaY: -1.6,
    } satisfies ArchitecturalPartMeta;
    group.add(seaMesh);
    disposables.push(seaGeo);

    // 3. Glazed Exhibition Volumes (3 pavilions)
    const pavOffsets = [
      { x: -3.2, z: -0.9, w: 3.1, d: 2.5, h: 1.9, title: 'Oceanography Archive Pavilion', layer: 'level1' as const },
      { x: 0.3, z: -1.2, w: 3.4, d: 2.8, h: 2.3, title: 'Tidal Observatory Hall', layer: 'level1' as const },
      { x: 3.6, z: -0.6, w: 2.7, d: 2.2, h: 1.7, title: 'Coastal Lecture Theater', layer: 'level2' as const },
    ];
    for (let i = 0; i < pavOffsets.length; i++) {
      const p = pavOffsets[i];
      const boxGeo = new THREE.BoxGeometry(p.w, p.h, p.d);
      const boxMesh = new THREE.Mesh(boxGeo, glassMat);
      boxMesh.position.set(p.x, 0.45 + p.h / 2, p.z);
      boxMesh.renderOrder = 2;
      registerPart(
        boxMesh,
        {
          id: `kuroshio-pav-${i + 1}`,
          title: p.title,
          layer: p.layer,
          spec: 'Marine-glazed volume beneath sheltering basalt wave shell',
          baseY: 0.45 + p.h / 2,
          explodeDeltaY: 1.1 + i * 0.4,
        },
        clickables,
        wireOverlays,
        disposables
      );
      group.add(boxMesh);
      disposables.push(boxGeo);
    }

    // 4. Sweeping Wave-Shell Canopy (Extruded custom wave profile)
    const waveShape = new THREE.Shape();
    waveShape.moveTo(-6.6, 0.0);
    waveShape.bezierCurveTo(-4.8, 0.2, -3.4, 3.3, -0.5, 3.6);
    waveShape.bezierCurveTo(2.4, 3.9, 4.6, 2.2, 6.6, 2.5);
    waveShape.lineTo(6.6, 2.25);
    waveShape.bezierCurveTo(4.5, 1.95, 2.3, 3.5, -0.5, 3.22);
    waveShape.bezierCurveTo(-3.2, 2.95, -4.5, 0.1, -6.2, 0.0);
    waveShape.closePath();

    const waveGeo = new THREE.ExtrudeGeometry(waveShape, {
      depth: 5.4,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.14,
      bevelSegments: 3,
    });
    waveGeo.translate(0, 0, -2.7);
    const waveMesh = new THREE.Mesh(waveGeo, primaryMat);
    registerPart(
      waveMesh,
      {
        id: 'kuroshio-wave-shell',
        title: 'Aerodynamic Wave Shell',
        layer: 'roof',
        spec: '48m clear-span composite roof deflecting coastal winds',
        baseY: 0.45,
        explodeDeltaY: 3.8,
      },
      clickables,
      wireOverlays,
      disposables
    );
    group.add(waveMesh);
    disposables.push(waveGeo);

    // 5. Timber Interior Acoustic Soffit Ribs
    for (let i = 0; i < 4; i++) {
      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.2 + i * 2.6, 0.6, -2.2),
        new THREE.Vector3(-4.0 + i * 2.6, 2.7, 0.0),
        new THREE.Vector3(-3.8 + i * 2.6, 1.9, 2.1),
      ]);
      const ribGeo = new THREE.TubeGeometry(ribCurve, 20, 0.12, 8, false);
      const ribMesh = new THREE.Mesh(ribGeo, timberRibMat);
      registerPart(
        ribMesh,
        {
          id: `kuroshio-rib-${i + 1}`,
          title: `Structural Spaceframe Rib 0${i + 1}`,
          layer: 'level2',
          spec: 'Primary arched steel & cedar soffit spine',
          baseY: 0.45,
          explodeDeltaY: 2.3,
        },
        clickables,
        wireOverlays,
        disposables
      );
      group.add(ribMesh);
      disposables.push(ribGeo);
    }
  }

  return {
    group,
    clickables,
    primaryMaterials,
    glassMaterials,
    accentMaterials,
    wireOverlays,
    disposables,
  };
}
