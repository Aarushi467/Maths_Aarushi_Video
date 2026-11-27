import React from 'react';
import { BACKGROUND_MOTION_CONFIG, SceneBackgroundConfig } from '../../config/backgroundMotionConfig';
import { BackgroundTexture } from './BackgroundTexture';
import { ArchitecturalGrid } from './ArchitecturalGrid';
import { FloatingShapes } from './FloatingShapes';
import { AmbientObjects } from './AmbientObjects';
import { Selective3DEnvironment } from './Selective3DEnvironment';

export interface LivingGeometryProps {
  sceneId: 'scene01' | 'scene02' | 'scene03' | 'scene04' | 'scene05' | 'scene06';
  configOverride?: Partial<SceneBackgroundConfig>;
}

/**
 * LivingGeometry Master Coordinator
 * Orchestrates multi-layered background motion, depth, and secondary environmental
 * visual effects while preserving the foreground mathematical priority.
 */
export const LivingGeometry: React.FC<LivingGeometryProps> = ({
  sceneId,
  configOverride,
}) => {
  if (!BACKGROUND_MOTION_CONFIG.globalEnabled) {
    return null;
  }

  const baseConfig = BACKGROUND_MOTION_CONFIG.scenes[sceneId] || BACKGROUND_MOTION_CONFIG.scenes.scene01;
  const config = { ...baseConfig, ...configOverride };

  if (!config.enabled) {
    return null;
  }

  const speedMult = BACKGROUND_MOTION_CONFIG.globalSpeedMultiplier;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* LAYER 01: Subtle Editorial Print / Paper Halftone Texture */}
      <BackgroundTexture opacity={config.textureOpacity} />

      {/* LAYER 02: Architectural Modular Swiss Grid Motion */}
      <ArchitecturalGrid
        opacity={config.gridLineOpacity}
        speed={config.gridMotionSpeed * speedMult}
      />

      {/* LAYER 03: Floating Geometric Elements & Dynamic Construction Rules */}
      {config.floatingShapes && (
        <FloatingShapes
          opacity={config.shapesOpacity}
          speed={config.shapesDriftSpeed * speedMult}
          showAccentRed={config.accentColors}
        />
      )}

      {/* LAYER 04: Ambient Mathematical Atmosphere (Ghosted Brackets & Coordinate Dots) */}
      {config.ambientMath && (
        <AmbientObjects
          opacity={config.ambientMathOpacity}
          speed={config.shapesDriftSpeed * speedMult}
        />
      )}

      {/* LAYER 05: Selective 3D Background Environment (Scene 04 & Scene 05) */}
      {config.selective3D && (
        <Selective3DEnvironment
          opacity={config.selective3DOpacity}
          speed={speedMult}
          centerX={sceneId === 'scene04' ? 1620 : 1580}
          centerY={sceneId === 'scene04' ? 240 : 280}
        />
      )}
    </div>
  );
};
