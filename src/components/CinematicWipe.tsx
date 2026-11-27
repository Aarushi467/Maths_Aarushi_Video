import React from 'react';
import { COLORS } from '../styles/colors';

interface CinematicWipeProps {
  progress: number; // 0 to 1
  direction?: 'left-to-right' | 'diagonal';
  color?: string;
  bandWidth?: number;
}

export const CinematicWipe: React.FC<CinematicWipeProps> = ({
  progress,
  direction = 'diagonal',
  color = COLORS.SIGNAL_RED,
  bandWidth = 24,
}) => {
  if (progress <= 0 || progress >= 1) return null;

  // Diagonal clip path calculation
  // progress goes from -20% to 120%
  const offset = progress * 140 - 20;

  if (direction === 'diagonal') {
    return (
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 100,
        }}
      >
        {/* Leading edge band */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${offset}%`,
            width: `${bandWidth}px`,
            height: '100%',
            backgroundColor: color,
            transform: 'skewX(-25deg)',
            boxShadow: `0 0 20px ${color}`,
          }}
        />
      </div>
    );
  }

  // Horizontal wipe
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${progress * 100}%`,
        height: '100%',
        backgroundColor: color,
        pointerEvents: 'none',
        zIndex: 100,
        opacity: progress < 0.5 ? progress * 2 : (1 - progress) * 2,
      }}
    />
  );
};
