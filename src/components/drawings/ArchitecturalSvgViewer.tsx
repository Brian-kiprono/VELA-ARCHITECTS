import React from 'react';
import type { DrawingType } from '../../data/drawings';

export interface DrawingLayersState {
  grid: boolean;
  dimensions: boolean;
  structure: boolean;
  circulation: boolean;
}

interface ArchitecturalSvgProps {
  type: DrawingType;
  layers: DrawingLayersState;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

export const ArchitecturalSvgDrawing: React.FC<ArchitecturalSvgProps> = ({
  type,
  layers,
  svgRef,
}) => {
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 620"
      className="w-full h-full select-none"
      role="img"
      aria-label={`Conceptual architectural ${type} drawing`}
    >
      <rect width="1000" height="620" fill="#FDFCF9" />

      {/* Structural Engineering Grid */}
      {layers.grid && (
        <g stroke="#141413" strokeOpacity="0.12" strokeWidth="0.75">
          {[100, 220, 340, 460, 580, 700, 820, 900].map((x, idx) => (
            <g key={`gx-${x}`}>
              <line x1={x} y1="45" x2={x} y2="575" strokeDasharray="4 4" />
              <circle cx={x} cy="32" r="10" fill="none" strokeOpacity="0.35" />
              <text
                x={x}
                y="36"
                textAnchor="middle"
                fontSize="9"
                fontFamily="IBM Plex Mono, monospace"
                fill="#5C5953"
                stroke="none"
              >
                {idx + 1}
              </text>
            </g>
          ))}
          {[90, 200, 310, 420, 530].map((y, idx) => (
            <g key={`gy-${y}`}>
              <line x1="55" y1={y} x2="945" y2={y} strokeDasharray="4 4" />
              <circle cx="38" cy={y} r="10" fill="none" strokeOpacity="0.35" />
              <text
                x="38"
                y={y + 3}
                textAnchor="middle"
                fontSize="9"
                fontFamily="IBM Plex Mono, monospace"
                fill="#5C5953"
                stroke="none"
              >
                {String.fromCharCode(65 + idx)}
              </text>
            </g>
          ))}
        </g>
      )}

      {/* FLOOR PLAN (LEVEL 00) */}
      {type === 'Floor Plan' && (
        <g>
          {/* Reflecting Water Basin */}
          <path
            d="M 110 385 Q 340 355 560 400 T 895 365 L 895 520 L 110 520 Z"
            fill="#E2EAEF"
            stroke="#1C3D6E"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <text
            x="720"
            y="470"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            fill="#1C3D6E"
          >
            REFLECTING BASIN (-0.45M)
          </text>

          {/* Outer Cantilever Roof Projection (Dashed) */}
          <path
            d="M 115 260 C 180 110, 460 85, 710 140 C 835 168, 910 230, 885 320 C 855 405, 650 385, 480 350 C 310 315, 165 375, 115 260 Z"
            fill="none"
            stroke="#141413"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            strokeOpacity="0.5"
          />

          {/* Primary Curtain Wall & Gallery Envelope */}
          <path
            d="M 165 260 C 220 155, 445 130, 665 178 C 765 200, 825 250, 800 305 C 770 355, 595 330, 455 305 C 315 280, 210 330, 165 260 Z"
            fill="#F6F4EF"
            stroke="#141413"
            strokeWidth="2.2"
          />

          {/* Structural Piers & Acoustic Core */}
          {layers.structure && (
            <g fill="#141413">
              <path d="M 285 215 C 315 190, 360 198, 375 230 C 350 250, 305 248, 285 215 Z" />
              <path d="M 555 215 C 585 195, 635 205, 645 240 C 615 260, 565 250, 555 215 Z" />
              <ellipse cx="465" cy="245" rx="34" ry="18" fill="none" stroke="#141413" strokeWidth="2.5" />
            </g>
          )}

          {/* Circulation Spline */}
          {layers.circulation && (
            <path
              d="M 95 295 C 210 270, 345 275, 465 245 C 585 215, 725 240, 855 265"
              fill="none"
              stroke="#1C3D6E"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
          )}

          {/* Room Annotations */}
          <g fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fill="#141413">
            <text x="235" y="265" fontWeight="600">01 FOYER ATRIUM</text>
            <text x="435" y="205" fontWeight="600">02 MAIN SHELL GALLERY</text>
            <text x="665" y="278" fontWeight="600">03 RIVER TERRACE</text>
          </g>
        </g>
      )}

      {/* MEZZANINE PLAN (LEVEL 01) */}
      {type === 'Mezzanine Plan' && (
        <g>
          <path
            d="M 165 260 C 220 155, 445 130, 665 178 C 765 200, 825 250, 800 305 C 770 355, 595 330, 455 305 C 315 280, 210 330, 165 260 Z"
            fill="#F3F0E8"
            stroke="#141413"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />
          {/* Cantilevered Mezzanine Deck */}
          <path
            d="M 245 240 C 310 175, 480 165, 625 202 C 675 215, 700 245, 660 272 C 580 302, 420 265, 315 275 C 265 278, 225 260, 245 240 Z"
            fill="#FDFCF9"
            stroke="#141413"
            strokeWidth="2.2"
          />
          {/* Void to Atrium Below */}
          <ellipse
            cx="455"
            cy="228"
            rx="88"
            ry="32"
            fill="#EAE6DD"
            stroke="#141413"
            strokeWidth="1.2"
            strokeDasharray="5 3"
          />
          <line x1="378" y1="212" x2="532" y2="244" stroke="#141413" strokeWidth="0.7" strokeOpacity="0.4" />
          <line x1="378" y1="244" x2="532" y2="212" stroke="#141413" strokeWidth="0.7" strokeOpacity="0.4" />

          {layers.structure && (
            <g fill="#141413">
              <circle cx="325" cy="220" r="7" />
              <circle cx="585" cy="225" r="7" />
              <rect x="640" y="218" width="28" height="16" fill="none" stroke="#141413" strokeWidth="1.6" />
            </g>
          )}
          {layers.circulation && (
            <path
              d="M 260 250 C 340 285, 530 285, 650 232"
              fill="none"
              stroke="#1C3D6E"
              strokeWidth="1.6"
              strokeDasharray="3 3"
            />
          )}
          <text x="415" y="232" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#5C5953">
            ATRIUM VOID BELOW
          </text>
          <text x="275" y="205" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600" fill="#141413">
            CANTILEVERED READING RIBBON (+5.40M)
          </text>
        </g>
      )}

      {/* LONGITUDINAL SECTION */}
      {type === 'Longitudinal Section' && (
        <g>
          {/* Ground & Water Basin Datum */}
          <line x1="70" y1="450" x2="930" y2="450" stroke="#141413" strokeWidth="1.8" />
          <rect x="520" y="450" width="360" height="18" fill="#DCE6EE" stroke="#1C3D6E" strokeWidth="1" />
          <rect x="120" y="450" width="400" height="36" fill="#E6E1D6" />

          {/* Sweeping Roof Section Cut */}
          <path
            d="M 120 450 C 185 330, 310 215, 495 190 C 660 168, 795 230, 880 265 L 880 278 C 770 255, 655 215, 495 232 C 335 248, 235 350, 190 450 Z"
            fill="#141413"
          />
          {/* Secondary Ribbon Shell */}
          <path
            d="M 330 345 C 455 290, 625 295, 760 338 L 760 350 C 625 312, 465 308, 345 360 Z"
            fill="#474540"
          />

          {/* Glazing Mullions */}
          {layers.structure && (
            <g stroke="#141413" strokeWidth="1.2">
              {[270, 330, 390, 450, 510, 570, 630, 690].map((x) => (
                <line key={x} x1={x} y1="245" x2={x} y2="450" strokeOpacity="0.45" />
              ))}
            </g>
          )}

          {/* Daylight Angles */}
          {layers.circulation && (
            <g stroke="#1C3D6E" strokeWidth="1" strokeDasharray="4 4" strokeOpacity="0.75">
              <line x1="480" y1="115" x2="380" y2="450" />
              <line x1="540" y1="115" x2="465" y2="450" />
            </g>
          )}

          <text x="130" y="438" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#141413">
            DATUM +0.00M
          </text>
          <text x="440" y="168" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#141413">
            APEX +14.80M
          </text>
        </g>
      )}

      {/* WEST ELEVATION */}
      {type === 'West Elevation' && (
        <g>
          <line x1="70" y1="455" x2="930" y2="455" stroke="#141413" strokeWidth="2" />
          {/* Curved Glazed Mass */}
          <path
            d="M 210 455 L 210 275 C 330 225, 580 230, 740 295 L 740 455 Z"
            fill="#DCE4EA"
            fillOpacity="0.6"
            stroke="#141413"
            strokeWidth="1.5"
          />
          {/* Upper Sculptural Shell */}
          <path
            d="M 110 455 C 185 335, 315 190, 535 195 C 715 198, 835 255, 895 270 C 795 295, 650 250, 495 255 C 345 260, 250 365, 200 455 Z"
            fill="#EFECE4"
            stroke="#141413"
            strokeWidth="2"
          />
          {layers.structure && (
            <g stroke="#141413" strokeWidth="0.9" strokeOpacity="0.45">
              {[250, 295, 340, 385, 430, 475, 520, 565, 610, 655, 700].map((x) => (
                <line key={x} x1={x} y1="255" x2={x} y2="455" />
              ))}
            </g>
          )}
          {/* Water Reflection Line */}
          <line x1="110" y1="472" x2="895" y2="472" stroke="#1C3D6E" strokeWidth="1" strokeDasharray="12 6" />
          <text x="115" y="495" fontSize="10" fontFamily="IBM Plex Mono, monospace" fill="#1C3D6E">
            WATERLINE REFLECTION DATUM
          </text>
        </g>
      )}

      {/* EXPLODED AXONOMETRIC */}
      {type === 'Exploded Axonometric' && (
        <g>
          {/* Base Plinth */}
          <polygon
            points="500,530 780,445 500,375 220,445"
            fill="#E5E0D5"
            stroke="#141413"
            strokeWidth="1.6"
          />
          {/* Glazed Envelope */}
          <path
            d="M 275 355 C 370 300, 620 300, 725 355 C 625 405, 375 405, 275 355 Z"
            fill="#D8E3EB"
            fillOpacity="0.7"
            stroke="#1C3D6E"
            strokeWidth="1.5"
          />
          {/* Structural Ribs */}
          {layers.structure && (
            <g stroke="#141413" strokeWidth="1.3" fill="none">
              <path d="M 310 275 Q 500 210 690 275" />
              <path d="M 340 295 Q 500 230 660 295" />
              <path d="M 370 315 Q 500 250 630 315" />
            </g>
          )}
          {/* Outer Concrete Shell */}
          <path
            d="M 210 205 C 340 125, 650 115, 795 205 C 690 255, 345 265, 210 205 Z"
            fill="#F6F4EF"
            stroke="#141413"
            strokeWidth="2"
          />
          {layers.circulation && (
            <g stroke="#1C3D6E" strokeWidth="0.9" strokeDasharray="4 4">
              <line x1="220" y1="210" x2="220" y2="445" />
              <line x1="500" y1="145" x2="500" y2="530" />
              <line x1="780" y1="210" x2="780" y2="445" />
            </g>
          )}
          <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#141413">
            <text x="810" y="205">01 PRIMARY SHELL</text>
            <text x="720" y="285">02 TIMBER RIBS</text>
            <text x="750" y="355">03 CURTAIN WALL</text>
            <text x="795" y="450">04 BASALT PLINTH</text>
          </g>
        </g>
      )}

      {/* Dimension Lines */}
      {layers.dimensions && (
        <g stroke="#1C3D6E" strokeWidth="0.9" fill="#1C3D6E" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          <line x1="165" y1="555" x2="800" y2="555" />
          <line x1="165" y1="548" x2="165" y2="562" />
          <line x1="800" y1="548" x2="800" y2="562" />
          <text x="482" y="549" textAnchor="middle">
            OVERALL SPAN · 64.50 M
          </text>
        </g>
      )}

      {/* North Arrow & Scale Bar */}
      <g transform="translate(880, 530)">
        <circle cx="0" cy="0" r="16" fill="none" stroke="#141413" strokeWidth="1" />
        <polygon points="0,-13 4,4 0,0 -4,4" fill="#141413" />
        <text x="0" y="28" textAnchor="middle" fontSize="9" fontFamily="IBM Plex Mono, monospace" fill="#141413">
          N
        </text>
      </g>
      <text
        x="60"
        y="598"
        fontSize="9"
        fontFamily="IBM Plex Mono, monospace"
        fill="#5C5953"
      >
        VELA ARCHITECTS · CONCEPTUAL DEMONSTRATION DRAWING — NOT FOR CONSTRUCTION
      </text>
    </svg>
  );
};
