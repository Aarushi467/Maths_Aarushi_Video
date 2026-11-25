export const GRID = {
  canvasWidth: 1920,
  canvasHeight: 1080,
  marginX: 96,
  marginY: 64,
  columns: 12,
  gutter: 32,
  // (1920 - 2 * 96 - 11 * 32) / 12 = (1728 - 352) / 12 = 1376 / 12 = 114.666px
  colWidth: 114.666,
  borderWidth: {
    heavy: 5,
    medium: 3,
    thin: 2,
    hairline: 1,
  },
} as const;

export const colSpan = (span: number): number => {
  return span * GRID.colWidth + (span - 1) * GRID.gutter;
};
