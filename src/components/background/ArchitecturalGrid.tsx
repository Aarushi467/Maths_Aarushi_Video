import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

interface ArchitecturalGridProps {
  opacity?: number;
  speed?: number;
}

/**
 * Architectural Grid Motion (Swiss Modular System)
 * Renders fine 96px x 144px structural grid lines, slowly traveling
 * alignment guides, and animated registration crosshairs (+).
 */
export const ArchitecturalGrid: React.FC<ArchitecturalGridProps> = ({
  opacity = 0.07,
  speed = 1.0,
}) => {
  const frame = useCurrentFrame();

  // Slow horizontal and vertical traveling guide offsets
  const travelY = (frame * 0.4 * speed) % 96;
  const travelX = (frame * 0.6 * speed) % 144;

  // Crosshair coordinates (staggered positions across 1920x1080)
  const crosshairs = [
    { x: 288, y: 192 },
    { x: 576, y: 384 },
    { x: 864, y: 192 },
    { x: 1152, y: 576 },
    { x: 1440, y: 384 },
    { x: 1632, y: 768 },
    { x: 432, y: 768 },
    { x: 1008, y: 864 },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
        overflow: 'hidden',
      }}
    >
      <svg width="1920" height="1080" style={{ position: 'absolute', top: 0, left: 0 }}>
        <defs>
          {/* Main 144x96 Swiss Grid */}
          <pattern
            id="swiss-arch-grid"
            width="144"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 144 0 L 0 0 0 96"
              fill="none"
              stroke={COLORS.INK_BLACK}
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Base Grid Layer */}
        <rect width="100%" height="100%" fill="url(#swiss-arch-grid)" />

        {/* Dynamic Traveling Alignment Guide (Horizontal) */}
        <line
          x1="0"
          y1={travelY * 11}
          x2="1920"
          y2={travelY * 11}
          stroke={COLORS.SIGNAL_RED}
          strokeWidth="1.5"
          strokeDasharray="12 18"
          strokeOpacity="0.4"
        />

        {/* Dynamic Traveling Alignment Guide (Vertical) */}
        <line
          x1={travelX * 13}
          y1="0"
          x2={travelX * 13}
          y2="1080"
          stroke={COLORS.STONE_GREY}
          strokeWidth="1"
          strokeDasharray="8 12"
          strokeOpacity="0.5"
        />

        {/* Animated Registration Crosshairs (+) */}
        {crosshairs.map((pt, idx) => {
          // Subtle breathing offset
          const pulse = Math.sin((frame * 0.05 * speed) + idx) * 4;
          return (
            <g
              key={idx}
              transform={`translate(${pt.x}, ${pt.y + pulse})`}
              stroke={idx % 2 === 0 ? COLORS.SIGNAL_RED : COLORS.INK_BLACK}
              strokeWidth="1.5"
            >
              <line x1="-8" y1="0" x2="8" y2="0" />
              <line x1="0" y1="-8" x2="0" y2="8" />
              {/* Micro-coordinate label */}
              <text
                x="12"
                y="14"
                fontFamily={TYPOGRAPHY.fontFamily.mono}
                fontSize="10"
                fill={COLORS.STONE_GREY}
                stroke="none"
                opacity="0.8"
              >
                {`R${idx + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
