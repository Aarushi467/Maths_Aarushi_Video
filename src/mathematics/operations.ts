import { MatrixData, getDimensions } from './matrices';

export interface CellMultiplicationStep {
  outputRow: number;
  outputCol: number;
  rowA: number[];
  colB: number[];
  pairs: Array<{ a: number; b: number; product: number }>;
  sum: number;
  expression: string;
  intermediateExpression: string;
}

export const addMatrices = (a: MatrixData, b: MatrixData): MatrixData => {
  const dimA = getDimensions(a);
  const dimB = getDimensions(b);
  if (dimA.rows !== dimB.rows || dimA.cols !== dimB.cols) {
    throw new Error(`Incompatible dimensions for addition: ${dimA.rows}x${dimA.cols} vs ${dimB.rows}x${dimB.cols}`);
  }
  return a.map((row, r) => row.map((val, c) => val + b[r][c]));
};

export const scalarMultiply = (scalar: number, a: MatrixData): MatrixData => {
  return a.map((row) => row.map((val) => scalar * val));
};

export const multiplyMatrices = (a: MatrixData, b: MatrixData): MatrixData => {
  const dimA = getDimensions(a);
  const dimB = getDimensions(b);
  if (dimA.cols !== dimB.rows) {
    throw new Error(`Incompatible dimensions for multiplication: ${dimA.cols} !== ${dimB.rows}`);
  }

  const result: MatrixData = [];
  for (let r = 0; r < dimA.rows; r++) {
    const newRow: number[] = [];
    for (let c = 0; c < dimB.cols; c++) {
      let sum = 0;
      for (let k = 0; k < dimA.cols; k++) {
        sum += a[r][k] * b[k][c];
      }
      newRow.push(sum);
    }
    result.push(newRow);
  }
  return result;
};

export const getMultiplicationStepDetails = (
  a: MatrixData,
  b: MatrixData,
  outRow: number,
  outCol: number
): CellMultiplicationStep => {
  const dimA = getDimensions(a);
  const rowA = a[outRow];
  const colB = b.map((r) => r[outCol]);

  const pairs = [];
  let sum = 0;
  for (let k = 0; k < dimA.cols; k++) {
    const valA = rowA[k];
    const valB = colB[k];
    const product = valA * valB;
    pairs.push({ a: valA, b: valB, product });
    sum += product;
  }

  const exprTerms = pairs.map((p) => `(${p.a} × ${p.b})`).join(' + ');
  const intermediateTerms = pairs.map((p) => `${p.product}`).join(' + ');

  return {
    outputRow: outRow,
    outputCol: outCol,
    rowA,
    colB,
    pairs,
    sum,
    expression: exprTerms,
    intermediateExpression: intermediateTerms,
  };
};
