import React from 'react';
import { COLORS } from '../../styles/colors';

interface BackgroundTextureProps {
  opacity?: number;
}

/**
 * Editorial Print & Paper Texture
 * Generates an SVG-based fine tactile grain pattern and halftone grid.
 * Extremely subtle (opacity ~0.03 - 0.05) to preserve typography crispness.
 */
export const BackgroundTexture: React.FC<BackgroundTextureProps> = ({
  opacity = 0.035,
}) => {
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
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* 12px Micro-dot print halftone pattern */}
          <pattern
            id="halftone-dots"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="0.8" fill={COLORS.INK_BLACK} />
            <circle cx="8" cy="8" r="0.6" fill={COLORS.STONE_GREY} />
          </pattern>

          {/* Diagonal micro-lines */}
          <pattern
            id="micro-hatch"
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="24"
              x2="24"
              y2="0"
              stroke={COLORS.STONE_GREY}
              strokeWidth="0.5"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#halftone-dots)" />
        <rect width="100%" height="100%" fill="url(#micro-hatch)" />
      </svg>
    </div>
  );
};
