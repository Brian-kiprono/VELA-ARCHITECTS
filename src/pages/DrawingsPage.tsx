import React, { useRef, useState } from 'react';
import { Download, Maximize2, Minimize2, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import {
  ArchitecturalSvgDrawing,
  type DrawingLayersState,
} from '../components/drawings/ArchitecturalSvgViewer';
import { DRAWINGS } from '../data/drawings';
import { sanitizeSvgForExport } from '../utils/security';

export const DrawingsPage: React.FC = () => {
  const [activeId, setActiveId] = useState(DRAWINGS[0].id);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [layers, setLayers] = useState<DrawingLayersState>({
    grid: true,
    dimensions: true,
    structure: true,
    circulation: true,
  });

  const dragOriginRef = useRef({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement | null>(null);
  const viewerRef = useRef<HTMLDivElement | null>(null);

  const activeDrawing = DRAWINGS.find((d) => d.id === activeId) ?? DRAWINGS[0];

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragOriginRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setPan({
      x: Math.max(-400, Math.min(400, e.clientX - dragOriginRef.current.x)),
      y: Math.max(-300, Math.min(300, e.clientY - dragOriginRef.current.y)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const toggleFullscreen = async () => {
    if (!isFullscreen && viewerRef.current?.requestFullscreen) {
      try {
        await viewerRef.current.requestFullscreen();
        setIsFullscreen(true);
        return;
      } catch {
        // Fallback to expanded viewport mode if iframe blocks native fullscreen
      }
    } else if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    setIsFullscreen((prev) => !prev);
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(svgRef.current);
    const clean = sanitizeSvgForExport(raw);
    const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeDrawing.sheetNumber.toLowerCase()}-${activeDrawing.projectSlug}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleLayer = (key: keyof DrawingLayersState) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 lg:py-20">
      <header className="max-w-3xl space-y-4 pb-10 border-b border-[rgba(20,20,19,0.12)]">
        <p className="text-xs font-medium tracking-[0.14em] text-[#5C5953]">
          Orthographic Documentation
        </p>
        <h1 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.04] font-normal text-[#141413]">
          Floor Plans &amp; Technical Drawings
        </h1>
        <p className="text-base text-[#5C5953] leading-relaxed">
          Inspect crisp scalable vector floor plans, longitudinal sections, elevations, and
          exploded axonometrics. Notice: all sheets below are illustrative conceptual demonstration
          studies and do not constitute certified construction documentation.
        </p>
      </header>

      {/* Sheet Tabs */}
      <div className="py-6 flex flex-wrap items-center justify-between gap-4 border-b border-[rgba(20,20,19,0.1)]">
        <div role="tablist" aria-label="Technical Drawing Sheets" className="flex flex-wrap gap-2">
          {DRAWINGS.map((drawing) => {
            const active = drawing.id === activeDrawing.id;
            return (
              <button
                key={drawing.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveId(drawing.id);
                  resetView();
                }}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#141413] text-[#F6F4EF]'
                    : 'bg-[#EAE6DD] text-[#141413] hover:bg-[#DDD7CA]'
                }`}
              >
                {drawing.sheetNumber} · {drawing.type}
              </button>
            );
          })}
        </div>

        {/* Layer Visibility Toggles */}
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Drawing layers">
          {(
            [
              { key: 'grid', label: 'Grid' },
              { key: 'dimensions', label: 'Dimensions' },
              { key: 'structure', label: 'Structure' },
              { key: 'circulation', label: 'Circulation' },
            ] as const
          ).map((l) => (
            <button
              key={l.key}
              type="button"
              onClick={() => toggleLayer(l.key)}
              aria-pressed={layers[l.key]}
              className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                layers[l.key]
                  ? 'border-[#1C3D6E] bg-[#1C3D6E] text-[#F6F4EF]'
                  : 'border-[rgba(20,20,19,0.16)] bg-[#FDFCF9] text-[#5C5953]'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Pan/Zoom Drawing Canvas */}
      <div
        ref={viewerRef}
        className={`mt-8 border border-[rgba(20,20,19,0.14)] bg-[#FDFCF9] flex flex-col ${
          isFullscreen ? 'fixed inset-0 z-50 m-0' : ''
        }`}
      >
        {/* Viewer Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-[#EAE6DD]/70 border-b border-[rgba(20,20,19,0.12)]">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono-tech font-medium text-[#141413]">
              {activeDrawing.sheetNumber}
            </span>
            <span aria-hidden="true" className="text-[#5C5953]">·</span>
            <span className="font-medium text-[#141413]">{activeDrawing.projectTitle}</span>
            <span aria-hidden="true" className="text-[#5C5953]">·</span>
            <span className="font-mono-tech text-[#5C5953]">{activeDrawing.scale}</span>
            <span aria-hidden="true" className="text-[#5C5953]">·</span>
            <span className="font-mono-tech text-[#1C3D6E]">{activeDrawing.datum}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
              aria-label="Zoom out drawing"
              className="p-2 bg-[#FDFCF9] border border-[rgba(20,20,19,0.16)] hover:bg-[#EAE6DD]"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-mono-tech text-xs px-2 tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
              aria-label="Zoom in drawing"
              className="p-2 bg-[#FDFCF9] border border-[rgba(20,20,19,0.16)] hover:bg-[#EAE6DD]"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset zoom and pan"
              className="p-2 bg-[#FDFCF9] border border-[rgba(20,20,19,0.16)] hover:bg-[#EAE6DD]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen viewer' : 'Expand drawing fullscreen'}
              className="p-2 bg-[#FDFCF9] border border-[rgba(20,20,19,0.16)] hover:bg-[#EAE6DD]"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadSvg}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Export SVG
            </button>
          </div>
        </div>

        {/* SVG Viewport */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`relative overflow-hidden bg-[#FDFCF9] ${
            isFullscreen ? 'flex-1' : 'h-[420px] sm:h-[540px] lg:h-[620px]'
          } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          <div
            className="w-full h-full flex items-center justify-center transition-transform duration-75"
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
          >
            <ArchitecturalSvgDrawing
              type={activeDrawing.type}
              layers={layers}
              svgRef={svgRef}
            />
          </div>
        </div>

        {/* Sheet Caption & Legal Disclaimer */}
        <div className="px-4 sm:px-6 py-4 border-t border-[rgba(20,20,19,0.1)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p className="text-[#141413]">{activeDrawing.caption}</p>
          <p className="font-mono-tech text-[#5C5953] shrink-0">{activeDrawing.disclaimer}</p>
        </div>
      </div>
    </div>
  );
};
