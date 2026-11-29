import React, { Suspense, useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, X } from 'lucide-react';
import type {
  ArchitecturalPartMeta,
  FloorFilter,
  MaterialFinishId,
  ModelPresetId,
  RenderMode,
} from '../three/ArchitectureModels';
import type { CameraPreset, LightingMood } from '../three/ArchitectureViewport';
import { useRouter } from '../utils/router';

const LazyViewport = React.lazy(() =>
  import('../three/ArchitectureViewport').then((mod) => ({
    default: mod.ArchitectureViewport,
  }))
);

const MODEL_OPTIONS: Array<{ id: ModelPresetId; label: string; subtitle: string }> = [
  { id: 'solis-pavilion', label: 'Solis Pavilion', subtitle: 'Basel · Post-tensioned Shell' },
  { id: 'vortex-tower', label: 'Vortex Tower', subtitle: 'Singapore · Parametric Terraces' },
  { id: 'kuroshio-forum', label: 'Maritime Forum', subtitle: 'Naoshima · Basalt Wave Canopy' },
];

const FINISH_OPTIONS: Array<{ id: MaterialFinishId; label: string; swatch: string }> = [
  { id: 'chalk-concrete', label: 'Chalk Concrete', swatch: '#EDEAE2' },
  { id: 'brushed-aluminum', label: 'Anodized', swatch: '#C5CAD0' },
  { id: 'warm-travertine', label: 'Travertine', swatch: '#D9CDB8' },
  { id: 'dark-basalt', label: 'Basalt', swatch: '#2C2E30' },
];

export const ExplorationPage: React.FC = () => {
  const { search } = useRouter();
  const initialModel = (() => {
    const params = new URLSearchParams(search);
    const m = params.get('model');
    if (m === 'solis-pavilion' || m === 'vortex-tower' || m === 'kuroshio-forum') {
      return m;
    }
    return 'solis-pavilion';
  })();

  const [preset, setPreset] = useState<ModelPresetId>(initialModel);
  const [finish, setFinish] = useState<MaterialFinishId>('chalk-concrete');
  const [renderMode, setRenderMode] = useState<RenderMode>('shaded');
  const [floorFilter, setFloorFilter] = useState<FloorFilter>('all');
  const [explodeAmount, setExplodeAmount] = useState<number>(0);
  const [cameraType, setCameraType] = useState<'perspective' | 'orthographic'>('perspective');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [cameraTrigger, setCameraTrigger] = useState<number>(0);
  const [lightingMood, setLightingMood] = useState<LightingMood>('daylight');
  const [selectedPart, setSelectedPart] = useState<ArchitecturalPartMeta | null>(null);
  const [dockOpen, setDockOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'structure' | 'materials' | 'camera'>('structure');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        if (document.activeElement?.tagName === 'INPUT') return;
        setDockOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const triggerCamera = (nextPreset: CameraPreset) => {
    setCameraPreset(nextPreset);
    setCameraTrigger((n) => n + 1);
  };

  const resetAll = () => {
    setExplodeAmount(0);
    setFloorFilter('all');
    setRenderMode('shaded');
    setCameraType('perspective');
    setLightingMood('daylight');
    setSelectedPart(null);
    triggerCamera('hero');
  };

  const activeModelMeta = MODEL_OPTIONS.find((m) => m.id === preset) ?? MODEL_OPTIONS[0];

  return (
    <section
      aria-label="Interactive 3D Architectural Exploration"
      className="relative w-full h-[calc(100vh-4rem)] min-h-[540px] bg-[#EBE7DE] overflow-hidden"
    >
      {/* Isolated Full-Viewport WebGL Container */}
      <Suspense
        fallback={
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#EBE7DE] text-[#141413] p-6">
            <p className="font-display text-2xl">Initializing Spatial Geometry</p>
            <p className="mt-2 text-xs text-[#5C5953]">Loading WebGL architectural assembly...</p>
          </div>
        }
      >
        <LazyViewport
          preset={preset}
          finish={finish}
          renderMode={renderMode}
          floorFilter={floorFilter}
          explodeAmount={explodeAmount}
          cameraType={cameraType}
          cameraPreset={cameraPreset}
          cameraTrigger={cameraTrigger}
          lightingMood={lightingMood}
          selectedPart={selectedPart}
          onSelectPart={setSelectedPart}
        />
      </Suspense>

      {/* Top-Left Minimal Spec Header (Unobstructive) */}
      <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-8 z-10 max-w-sm">
        <div className="pointer-events-auto bg-[#F6F4EF]/95 border border-[rgba(20,20,19,0.14)] px-4 py-3">
          <p className="font-mono-tech text-[11px] text-[#5C5953]">
            3D ARCHITECTURAL STUDY · CLICK ELEMENTS TO INSPECT
          </p>
          <h1 className="font-display text-2xl font-normal text-[#141413] mt-0.5">
            {activeModelMeta.label}
          </h1>
          <p className="text-xs text-[#5C5953]">{activeModelMeta.subtitle}</p>
        </div>

        {/* Selected Component Annotation Card */}
        {selectedPart && (
          <div className="pointer-events-auto mt-3 bg-[#141413] text-[#F6F4EF] border border-white/15 px-4 py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono-tech text-[10px] text-[#D4C5A9] uppercase">
                  Layer: {selectedPart.layer}
                </p>
                <p className="text-sm font-medium mt-0.5">{selectedPart.title}</p>
                <p className="text-xs text-[#B8B3A8] mt-1">{selectedPart.spec}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPart(null)}
                aria-label="Dismiss component annotation"
                className="p-1 text-[#B8B3A8] hover:text-[#F6F4EF]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[min(940px,95vw)] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setDockOpen((o) => !o)}
          aria-expanded={dockOpen}
          className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-medium bg-[#141413] text-[#F6F4EF] border border-white/15 hover:bg-[#1C3D6E] transition-colors"
        >
          {dockOpen ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              Hide Controls (H)
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              Show Controls (H)
            </>
          )}
        </button>

        {dockOpen && (
          <div className="w-full bg-[#F6F4EF]/96 border border-[rgba(20,20,19,0.16)] p-3 sm:p-4 shadow-lg">
            {/* Top Row: Model Selector + Control Tabs + Reset */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[rgba(20,20,19,0.1)]">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select 3D Building">
                {MODEL_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPreset(m.id)}
                    aria-pressed={preset === m.id}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      preset === m.id
                        ? 'bg-[#141413] text-[#F6F4EF]'
                        : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                {(['structure', 'materials', 'camera'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === tab
                        ? 'bg-[#1C3D6E] text-[#F6F4EF]'
                        : 'text-[#5C5953] hover:text-[#141413]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetAll}
                  aria-label="Reset 3D view and layers"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-[rgba(20,20,19,0.2)] text-[#141413] hover:bg-[#EAE6DD] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
            </div>

            {/* Active Tab Controls */}
            <div className="pt-3">
              {activeTab === 'structure' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                    <label
                      htmlFor="explode-slider"
                      className="text-xs font-medium text-[#141413] whitespace-nowrap"
                    >
                      Exploded View
                    </label>
                    <input
                      id="explode-slider"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(explodeAmount * 100)}
                      onChange={(e) => setExplodeAmount(Number(e.target.value) / 100)}
                      className="w-full accent-[#1C3D6E]"
                    />
                    <span className="font-mono-tech text-xs text-[#5C5953] w-10 text-right tabular-nums">
                      {Math.round(explodeAmount * 100)}%
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Floor layer isolation">
                    {(
                      [
                        { id: 'all', label: 'All Layers' },
                        { id: 'plinth', label: 'Plinth' },
                        { id: 'level1', label: 'Level 01' },
                        { id: 'level2', label: 'Level 02' },
                        { id: 'roof', label: 'Roof Shell' },
                      ] as const
                    ).map((layer) => (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setFloorFilter(layer.id)}
                        aria-pressed={floorFilter === layer.id}
                        className={`px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          floorFilter === layer.id
                            ? 'bg-[#141413] text-[#F6F4EF]'
                            : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                        }`}
                      >
                        {layer.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'materials' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Material finish">
                    {FINISH_OPTIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFinish(f.id)}
                        aria-pressed={finish === f.id}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          finish === f.id
                            ? 'border-[#141413] bg-[#141413] text-[#F6F4EF]'
                            : 'border-[rgba(20,20,19,0.16)] bg-[#FDFCF9] text-[#141413]'
                        }`}
                      >
                        <span
                          className="w-3 h-3 border border-black/20"
                          style={{ backgroundColor: f.swatch }}
                          aria-hidden="true"
                        />
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5" role="group" aria-label="Render display mode">
                    {(
                      [
                        { id: 'shaded', label: 'Shaded PBR' },
                        { id: 'wireframe', label: 'Wireframe' },
                        { id: 'xray', label: 'X-Ray' },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setRenderMode(mode.id)}
                        aria-pressed={renderMode === mode.id}
                        className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          renderMode === mode.id
                            ? 'bg-[#1C3D6E] text-[#F6F4EF]'
                            : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'camera' && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Camera projection and angles">
                    <button
                      type="button"
                      onClick={() =>
                        setCameraType((c) => (c === 'perspective' ? 'orthographic' : 'perspective'))
                      }
                      className="px-3 py-1.5 text-xs font-medium bg-[#141413] text-[#F6F4EF] whitespace-nowrap shrink-0"
                    >
                      {cameraType === 'perspective' ? 'Perspective' : 'Orthographic'}
                    </button>
                    {(
                      [
                        { id: 'hero', label: 'Hero 3/4' },
                        { id: 'top', label: 'Top Plan' },
                        { id: 'elevation', label: 'Elevation' },
                        { id: 'axon', label: 'Axonometric' },
                      ] as const
                    ).map((cam) => (
                      <button
                        key={cam.id}
                        type="button"
                        onClick={() => triggerCamera(cam.id)}
                        className="px-2.5 py-1.5 text-xs font-medium bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA] whitespace-nowrap shrink-0"
                      >
                        {cam.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5" role="group" aria-label="Lighting environment">
                    {(
                      [
                        { id: 'daylight', label: 'Daylight' },
                        { id: 'twilight', label: 'Twilight' },
                        { id: 'gallery', label: 'Spotlight' },
                      ] as const
                    ).map((mood) => (
                      <button
                        key={mood.id}
                        type="button"
                        onClick={() => setLightingMood(mood.id)}
                        aria-pressed={lightingMood === mood.id}
                        className={`px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          lightingMood === mood.id
                            ? 'bg-[#1C3D6E] text-[#F6F4EF]'
                            : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                        }`}
                      >
                        {mood.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
