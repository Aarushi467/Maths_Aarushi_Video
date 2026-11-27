import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../../styles/colors';

interface FloatingShapesProps {
  opacity?: number;
  speed?: number;
  showAccentRed?: boolean;
}

/**
 * Floating Geometric Objects (Category A)
 * Renders large cropped arcs, concentric rings, slowly rotating square frames,
 * and diagonal construction lines to establish cinematic depth.
 */
export const FloatingShapes: React.FC<FloatingShapesProps> = ({
  opacity = 0.08,
  speed = 1.0,
  showAccentRed = true,
}) => {
  const frame = useCurrentFrame();

  // Slow, controlled deterministic motion curves
  const slowAngle = (frame * 0.12 * speed) % 360;
  const counterAngle = (-frame * 0.08 * speed) % 360;
  const driftY = Math.sin(frame * 0.015 * speed) * 24;
  const driftX = Math.cos(frame * 0.012 * speed) * 32;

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
        {/* SHAPE 1: Massive Cropped Circle (Top-Right) */}
        <g transform={`translate(${1720 + driftX * 0.5}, ${-40 + driftY * 0.5}) rotate(${slowAngle})`}>
          <circle
            r="320"
            fill="none"
            stroke={COLORS.INK_BLACK}
            strokeWidth="2.5"
            strokeDasharray="16 24"
          />
          <circle
            r="280"
            fill="none"
            stroke={showAccentRed ? COLORS.SIGNAL_RED : COLORS.STONE_GREY}
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          {/* Orbital satellite dot */}
          <circle cx="320" cy="0" r="6" fill={COLORS.SIGNAL_RED} />
        </g>

        {/* SHAPE 2: Concentric Ring & Cross (Bottom-Left) */}
        <g transform={`translate(${160 + driftX}, ${940 + driftY}) rotate(${counterAngle})`}>
          <circle
            r="220"
            fill="none"
            stroke={COLORS.STONE_GREY}
            strokeWidth="2"
          />
          <circle
            r="160"
            fill="none"
            stroke={COLORS.INK_BLACK}
            strokeWidth="1.5"
            strokeDasharray="8 12"
          />
          <line x1="-240" y1="0" x2="240" y2="0" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 6" />
          <line x1="0" y1="-240" x2="0" y2="240" stroke={COLORS.STONE_GREY} strokeWidth="1" strokeDasharray="4 6" />
        </g>

        {/* SHAPE 3: Slowly Rotating Outlined Square Frame (Center-Left) */}
        <g transform={`translate(${380 + driftX * 0.8}, ${420 + driftY * 0.8}) rotate(${slowAngle * 0.7})`}>
          <rect
            x="-70"
            y="-70"
            width="140"
            height="140"
            fill="none"
            stroke={COLORS.INK_BLACK}
            strokeWidth="2"
          />
          <rect
            x="-45"
            y="-45"
            width="90"
            height="90"
            fill="none"
            stroke={COLORS.STONE_GREY}
            strokeWidth="1"
            strokeDasharray="6 6"
          />
        </g>

        {/* SHAPE 4: Diagonal Architectural Construction Rule (Upper-Center) */}
        <g transform={`translate(${960 + driftX * 0.3}, ${240 + driftY * 0.3})`}>
          <line
            x1="-280"
            y1="-140"
            x2="280"
            y2="140"
            stroke={COLORS.STONE_GREY}
            strokeWidth="1.5"
            strokeDasharray="14 10"
          />
          <circle cx="-140" cy="-70" r="4" fill={COLORS.INK_BLACK} />
          <circle cx="140" cy="70" r="4" fill={showAccentRed ? COLORS.SIGNAL_RED : COLORS.INK_BLACK} />
        </g>

        {/* SHAPE 5: Floating Solid Micro-Blocks (Far Right) */}
        <g transform={`translate(${1600 + driftX * 0.6}, ${620 + driftY * 0.6}) rotate(${counterAngle * 1.2})`}>
          <rect
            x="-20"
            y="-20"
            width="40"
            height="40"
            fill={COLORS.BONE_WHITE}
            stroke={COLORS.INK_BLACK}
            strokeWidth="2"
          />
          <rect
            x="30"
            y="30"
            width="20"
            height="20"
            fill={COLORS.SIGNAL_RED}
            stroke={COLORS.INK_BLACK}
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
};
