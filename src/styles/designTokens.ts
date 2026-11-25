import { COLORS } from './colors';
import { TYPOGRAPHY } from './typography';
import { GRID } from './grid';

export const DESIGN_TOKENS = {
  colors: COLORS,
  typography: TYPOGRAPHY,
  grid: GRID,
  springs: {
    snappy: { damping: 15, mass: 0.6, stiffness: 180 },
    gentle: { damping: 20, mass: 1, stiffness: 120 },
    punchy: { damping: 12, mass: 0.4, stiffness: 220 },
  },
  timing: {
    fps: 30,
    sceneTransitionFrames: 20,
    cellRevealDuration: 10,
    bracketDrawDuration: 15,
  },
} as const;
