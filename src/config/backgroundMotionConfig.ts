/**
 * LIVING GEOMETRY — BACKGROUND MOTION CONFIGURATION
 * Master configuration for environmental motion, depth, and secondary visual layers.
 * 
 * Strict Radical Red aesthetic:
 * BONE WHITE: #F4F0E8
 * INK BLACK: #151515
 * SIGNAL RED: #D92332
 * STONE GREY: #A5A49C
 */

export interface SceneBackgroundConfig {
  enabled: boolean;
  textureOpacity: number;
  gridLineOpacity: number;
  gridMotionSpeed: number;
  floatingShapes: boolean;
  shapesOpacity: number;
  shapesDriftSpeed: number;
  ambientMath: boolean;
  ambientMathOpacity: number;
  selective3D: boolean;
  selective3DOpacity: number;
  accentColors: boolean; // Enables occasional subtle Signal Red tint in background accents
}

export interface BackgroundMasterConfig {
  globalEnabled: boolean;
  globalSpeedMultiplier: number;
  scenes: Record<string, SceneBackgroundConfig>;
}

export const BACKGROUND_MOTION_CONFIG: BackgroundMasterConfig = {
  globalEnabled: true,
  globalSpeedMultiplier: 1.0,
  scenes: {
    // Scene 01: The Hook — High kinetic energy, cropped circles, moving alignment bars
    scene01: {
      enabled: true,
      textureOpacity: 0.04,
      gridLineOpacity: 0.08,
      gridMotionSpeed: 1.2,
      floatingShapes: true,
      shapesOpacity: 0.12,
      shapesDriftSpeed: 1.0,
      ambientMath: true,
      ambientMathOpacity: 0.06,
      selective3D: false,
      selective3DOpacity: 0,
      accentColors: true,
    },
    // Scene 02: Meet the Matrix — Structured, architectural alignment guides, large ghosted brackets
    scene02: {
      enabled: true,
      textureOpacity: 0.035,
      gridLineOpacity: 0.07,
      gridMotionSpeed: 0.8,
      floatingShapes: true,
      shapesOpacity: 0.08,
      shapesDriftSpeed: 0.7,
      ambientMath: true,
      ambientMathOpacity: 0.08, // Ghosted brackets
      selective3D: false,
      selective3DOpacity: 0,
      accentColors: false,
    },
    // Scene 03: Basic Operations — Discrete geometric blocks, alignment crosshairs, cell patterns
    scene03: {
      enabled: true,
      textureOpacity: 0.035,
      gridLineOpacity: 0.06,
      gridMotionSpeed: 0.7,
      floatingShapes: true,
      shapesOpacity: 0.07,
      shapesDriftSpeed: 0.6,
      ambientMath: true,
      ambientMathOpacity: 0.06,
      selective3D: false,
      selective3DOpacity: 0,
      accentColors: true,
    },
    // Scene 04: Matrix Multiplication (Centerpiece) — Restrained, deep orbital tracks, selective 3D isometric cube
    scene04: {
      enabled: true,
      textureOpacity: 0.03,
      gridLineOpacity: 0.05, // Visually subordinate so calculations pop
      gridMotionSpeed: 0.5,
      floatingShapes: true,
      shapesOpacity: 0.06,
      shapesDriftSpeed: 0.5,
      ambientMath: true,
      ambientMathOpacity: 0.05,
      selective3D: true, // Subtle 3D background coordinate frame
      selective3DOpacity: 0.08,
      accentColors: true,
    },
    // Scene 05: Interpretation — Geometric harmony, vector field lines, coordinate depth
    scene05: {
      enabled: true,
      textureOpacity: 0.035,
      gridLineOpacity: 0.06,
      gridMotionSpeed: 0.8,
      floatingShapes: true,
      shapesOpacity: 0.08,
      shapesDriftSpeed: 0.7,
      ambientMath: true,
      ambientMathOpacity: 0.07,
      selective3D: true, // 3D wireframe plane
      selective3DOpacity: 0.07,
      accentColors: true,
    },
    // Scene 06: Final Takeaway — Assembling geometric forms, closing architectural lines
    scene06: {
      enabled: true,
      textureOpacity: 0.04,
      gridLineOpacity: 0.07,
      gridMotionSpeed: 0.6,
      floatingShapes: true,
      shapesOpacity: 0.09,
      shapesDriftSpeed: 0.5,
      ambientMath: true,
      ambientMathOpacity: 0.06,
      selective3D: false,
      selective3DOpacity: 0,
      accentColors: true,
    },
  },
};
