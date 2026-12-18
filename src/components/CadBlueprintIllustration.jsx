import React from 'react';

export default function CadBlueprintIllustration() {
  return (
    <div className="rounded-[8px] border border-[#343E48] bg-[#090D11] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#1C232B] border-b border-[#343E48] flex items-center justify-between gap-2">
        <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#FF6B24]">
          CAD-CONCEPT // SPM-CUSTOM-ARCH
        </span>
        <span className="font-mono-spec text-[11px] text-[#B8C2CC]">
          Conceptual Illustration — Not Fabrication-Ready
        </span>
      </div>

      <div className="p-4 sm:p-6 blueprint-grid-dark relative">
        <svg
          viewBox="0 0 760 440"
          className="w-full h-auto block"
          role="img"
          aria-label="Conceptual CAD wireframe illustration of a custom multi-station hydraulic and automation machine"
        >
          <defs>
            <pattern id="cad-fine-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#343E48"
                strokeWidth="0.5"
                strokeOpacity="0.45"
              />
            </pattern>
            <marker
              id="cad-arrow"
              viewBox="0 0 10 10"
              refX="5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#FF6B24" />
            </marker>
          </defs>

          <rect x="0" y="0" width="760" height="440" fill="url(#cad-fine-grid)" />

          {/* Outer Engineering Frame & Corner Brackets */}
          <rect
            x="20"
            y="20"
            width="720"
            height="400"
            fill="none"
            stroke="#52616F"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Base Machine Bed */}
          <rect
            x="110"
            y="300"
            width="540"
            height="46"
            fill="#1C232B"
            stroke="#B8C2CC"
            strokeWidth="1.5"
          />
          <rect
            x="130"
            y="346"
            width="500"
            height="18"
            fill="#101418"
            stroke="#52616F"
            strokeWidth="1.2"
          />
          {/* Anchor Pads */}
          <rect x="145" y="364" width="44" height="10" fill="#343E48" stroke="#B8C2CC" strokeWidth="1" />
          <rect x="358" y="364" width="44" height="10" fill="#343E48" stroke="#B8C2CC" strokeWidth="1" />
          <rect x="571" y="364" width="44" height="10" fill="#343E48" stroke="#B8C2CC" strokeWidth="1" />

          {/* Left Structural Column */}
          <rect
            x="140"
            y="105"
            width="44"
            height="195"
            fill="#1C232B"
            stroke="#B8C2CC"
            strokeWidth="1.5"
          />
          {/* Right Structural Column */}
          <rect
            x="456"
            y="105"
            width="44"
            height="195"
            fill="#1C232B"
            stroke="#B8C2CC"
            strokeWidth="1.5"
          />

          {/* Crown Assembly */}
          <rect
            x="128"
            y="68"
            width="384"
            height="37"
            fill="#1C232B"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />

          {/* Central Hydraulic Actuator Cylinder */}
          <rect
            x="286"
            y="42"
            width="68"
            height="63"
            fill="#101418"
            stroke="#FF6B24"
            strokeWidth="1.6"
          />
          <rect
            x="306"
            y="105"
            width="28"
            height="58"
            fill="#343E48"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          {/* Upper Platen / Tooling Ram */}
          <rect
            x="212"
            y="163"
            width="216"
            height="28"
            fill="#1C232B"
            stroke="#FF6B24"
            strokeWidth="1.5"
          />
          {/* Guide Rods */}
          <line x1="226" y1="105" x2="226" y2="300" stroke="#B8C2CC" strokeWidth="1.2" strokeDasharray="6 3" />
          <line x1="414" y1="105" x2="414" y2="300" stroke="#B8C2CC" strokeWidth="1.2" strokeDasharray="6 3" />

          {/* Lower Bolster & Custom Fixture Zone */}
          <rect
            x="208"
            y="256"
            width="224"
            height="44"
            fill="#101418"
            stroke="#B8C2CC"
            strokeWidth="1.4"
          />
          <rect
            x="252"
            y="234"
            width="136"
            height="22"
            fill="none"
            stroke="#E9B949"
            strokeWidth="1.3"
            strokeDasharray="3 3"
          />

          {/* Integrated Automation Conveyor & Control Cabinet on Right */}
          <rect
            x="500"
            y="238"
            width="138"
            height="22"
            fill="#1C232B"
            stroke="#B8C2CC"
            strokeWidth="1.3"
          />
          <circle cx="520" cy="249" r="6" fill="none" stroke="#FF6B24" strokeWidth="1.3" />
          <circle cx="569" cy="249" r="6" fill="none" stroke="#FF6B24" strokeWidth="1.3" />
          <circle cx="618" cy="249" r="6" fill="none" stroke="#FF6B24" strokeWidth="1.3" />

          {/* Control Enclosure Schematic */}
          <rect
            x="535"
            y="108"
            width="95"
            height="112"
            fill="#101418"
            stroke="#B8C2CC"
            strokeWidth="1.4"
          />
          <rect
            x="549"
            y="122"
            width="67"
            height="40"
            fill="#1C232B"
            stroke="#FF6B24"
            strokeWidth="1.2"
          />
          <circle cx="562" cy="184" r="5" fill="#FF6B24" />
          <circle cx="582" cy="184" r="5" fill="#E9B949" />
          <circle cx="602" cy="184" r="5" fill="#B8C2CC" />

          {/* Dimension Lines */}
          <line
            x1="110"
            y1="396"
            x2="650"
            y2="396"
            stroke="#FF6B24"
            strokeWidth="1"
            markerStart="url(#cad-arrow)"
            markerEnd="url(#cad-arrow)"
          />
          <text
            x="380"
            y="390"
            textAnchor="middle"
            fill="#FF6B24"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            ILLUSTRATIVE MACHINE FOOTPRINT (APPLICATION-DEPENDENT)
          </text>

          <line
            x1="76"
            y1="68"
            x2="76"
            y2="364"
            stroke="#B8C2CC"
            strokeWidth="1"
            markerStart="url(#cad-arrow)"
            markerEnd="url(#cad-arrow)"
          />
          <text
            x="68"
            y="220"
            textAnchor="middle"
            fill="#B8C2CC"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            transform="rotate(-90 68 220)"
          >
            CLEARANCE ENVELOPE
          </text>

          {/* Annotations */}
          <text x="320" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            01 // ACTUATION HEAD
          </text>
          <text x="320" y="224" textAnchor="middle" fill="#E9B949" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            02 // CUSTOM TOOLING ZONE
          </text>
          <text x="582" y="96" textAnchor="middle" fill="#B8C2CC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            03 // HMI &amp; CONTROL CABINET
          </text>
          <text x="572" y="280" textAnchor="middle" fill="#B8C2CC" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            04 // INFEED / OUTFEED
          </text>
        </svg>
      </div>
    </div>
  );
}
