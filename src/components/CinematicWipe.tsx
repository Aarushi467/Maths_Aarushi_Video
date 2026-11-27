import React from 'react';
import { COLORS } from '../styles/colors';

interface CinematicWipeProps {
  progress: number; // 0 to 1
  type?: 'dual-blade' | 'curtain' | 'split-shutter';
  direction?: 'left-to-right' | 'right-to-left' | 'top-to-bottom';
}

/**
 * Quintic Smootherstep function (3Blue1Brown grammar - huashu-art-motion)
 * S_2(t) = 6t^5 - 15t^4 + 10t^3
 * Ensures both first and second derivatives are zero at endpoints.
 */
export const smootherstep = (t: number): number => {
  const clampT = Math.max(0, Math.min(1, t));
  return clampT * clampT * clampT * (clampT * (clampT * 6 - 15) + 10);
};

export const CinematicWipe: React.FC<CinematicWipeProps> = ({
  progress,
  type = 'dual-blade',
  direction = 'left-to-right',
}) => {
  if (progress <= 0 || progress >= 1) return null;

  const smoothProgress = smootherstep(progress);

  if (type === 'dual-blade') {
    // A high-contrast Neo-Brutalist dual-blade wipe:
    // Leading blade in Signal Red, followed by an Ink Black solid curtain.
    // Progress 0: offscreen left (-30%)
    // Progress 1: fully covering screen (120%)
    const redBladeX = smoothProgress * 150 - 25;
    const blackCurtainX = smoothProgress * 150 - 35;

    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 999,
          overflow: 'hidden',
        }}
      >
        {/* Solid Ink Black trailing body */}
        <div
          style={{
            position: 'absolute',
            top: -50,
            bottom: -50,
            left: 0,
            width: `${Math.max(0, blackCurtainX)}%`,
            backgroundColor: COLORS.INK_BLACK,
            transform: 'skewX(-16deg)',
            transformOrigin: 'top left',
          }}
        />

        {/* Signal Red leading blade */}
        <div
          style={{
            position: 'absolute',
            top: -50,
            bottom: -50,
            left: `${redBladeX}%`,
            width: '42px',
            backgroundColor: COLORS.SIGNAL_RED,
            transform: 'skewX(-16deg)',
            boxShadow: `0 0 28px ${COLORS.SIGNAL_RED}`,
          }}
        />
      </div>
    );
  }

  if (type === 'split-shutter') {
    // Upper and lower halves slide in from opposite sides
    const topX = (1 - smoothProgress) * -100;
    const bottomX = (1 - smoothProgress) * 100;

    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 999,
          overflow: 'hidden',
        }}
      >
        {/* Top half */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '50%',
            backgroundColor: COLORS.INK_BLACK,
            borderBottom: `6px solid ${COLORS.SIGNAL_RED}`,
            transform: `translateX(${topX}%)`,
          }}
        />

        {/* Bottom half */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '50%',
            backgroundColor: COLORS.INK_BLACK,
            borderTop: `6px solid ${COLORS.SIGNAL_RED}`,
            transform: `translateX(${bottomX}%)`,
          }}
        />
      </div>
    );
  }

  // Curtain wipe
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${smoothProgress * 100}%`,
        height: '100%',
        backgroundColor: COLORS.INK_BLACK,
        borderRight: `8px solid ${COLORS.SIGNAL_RED}`,
        pointerEvents: 'none',
        zIndex: 999,
      }}
    />
  );
};
