export type MatrixData = number[][];

export interface MatrixDimensions {
  rows: number;
  cols: number;
}

export interface MatrixEntryCoords {
  row: number; // 0-indexed internally
  col: number; // 0-indexed internally
}

export const MATRIX_A: MatrixData = [
  [1, 2],
  [3, 4],
];

export const MATRIX_B: MatrixData = [
  [2, 0],
  [1, 2],
];

export const getDimensions = (m: MatrixData): MatrixDimensions => {
  return {
    rows: m.length,
    cols: m[0] ? m[0].length : 0,
  };
};

export const formatDimensions = (dims: MatrixDimensions): string => {
  return `${dims.rows} × ${dims.cols}`;
};
