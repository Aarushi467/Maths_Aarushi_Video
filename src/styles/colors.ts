export const COLORS = {
  BONE_WHITE: '#F4F0E8',
  INK_BLACK: '#151515',
  SIGNAL_RED: '#D92332',
  STONE_GREY: '#A5A49C',
} as const;

export type ColorToken = keyof typeof COLORS;
