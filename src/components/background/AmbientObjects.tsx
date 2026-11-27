import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

interface AmbientObjectsProps {
  opacity?: number;
  speed?: number;
}

/**
 * Abstract Mathematical Environment (Category C)
 * Renders oversized translucent matrix brackets, abstract coordinate lattice
 * dots, and dimensional watermarks in deep background space.
 */
export const AmbientObjects: React.FC<AmbientObjectsProps> = ({
  opacity = 0.06,
  speed = 1.0,
}) => {
  const frame = useCurrentFrame();

  // Subtle floating motion
  const driftY = Math.sin(frame * 0.01 * speed) * 18;
  const driftX = Math.cos(frame * 0.008 * speed) * 22;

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
        {/* ELEMENT 1: Gigantic Ghosted Matrix Left Bracket (Left Screen) */}
        <g transform={`translate(${70 + driftX * 0.5}, ${160 + driftY * 0.5})`}>
          <path
            d="M 60 0 L 0 0 L 0 540 L 60 540"
            fill="none"
            stroke={COLORS.INK_BLACK}
            strokeWidth="8"
            strokeLinecap="square"
          />
        </g>

        {/* ELEMENT 2: Gigantic Ghosted Matrix Right Bracket (Right Screen) */}
        <g transform={`translate(${1790 + driftX * 0.5}, ${380 + driftY * 0.5})`}>
          <path
            d="M -60 0 L 0 0 L 0 540 L -60 540"
            fill="none"
            stroke={COLORS.INK_BLACK}
            strokeWidth="8"
            strokeLinecap="square"
          />
        </g>

        {/* ELEMENT 3: Abstract 2x2 Coordinate Dot Lattice (Center-Right) */}
        <g transform={`translate(${1420 + driftX}, ${200 + driftY})`}>
          <circle cx="0" cy="0" r="4" fill={COLORS.SIGNAL_RED} />
          <circle cx="80" cy="0" r="3" fill={COLORS.STONE_GREY} />
          <circle cx="0" cy="80" r="3" fill={COLORS.STONE_GREY} />
          <circle cx="80" cy="80" r="4" fill={COLORS.INK_BLACK} />
          <line x1="0" y1="0" x2="80" y2="0" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="80" x2="80" y2="80" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="0" y1="0" x2="0" y2="80" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 4" />
          <line x1="80" y1="0" x2="80" y2="80" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 4" />
        </g>

        {/* ELEMENT 4: Faint Linear Algebra Space Notation Watermark (Bottom Center) */}
        <g transform={`translate(${960 + driftX * 0.4}, ${980 + driftY * 0.4})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontFamily={TYPOGRAPHY.fontFamily.mono}
            fontSize="48"
            fontWeight="bold"
            letterSpacing="0.2em"
            fill={COLORS.STONE_GREY}
          >
            ℝ²ˣ² // LINEAR SPACE
          </text>
        </g>
      </svg>
    </div>
  );
};
