import { MATRIX_A, MATRIX_B } from './matrices';
import {
  addMatrices,
  scalarMultiply,
  multiplyMatrices,
  getMultiplicationStepDetails,
} from './operations';

export const runVerificationChecks = () => {
  // 1. Addition check
  const sumAB = addMatrices(MATRIX_A, MATRIX_B);
  console.assert(sumAB[0][0] === 3 && sumAB[0][1] === 2, 'Addition row 0 mismatch');
  console.assert(sumAB[1][0] === 4 && sumAB[1][1] === 6, 'Addition row 1 mismatch');

  // 2. Scalar check
  const scaled2A = scalarMultiply(2, MATRIX_A);
  console.assert(scaled2A[0][0] === 2 && scaled2A[0][1] === 4, 'Scalar row 0 mismatch');
  console.assert(scaled2A[1][0] === 6 && scaled2A[1][1] === 8, 'Scalar row 1 mismatch');

  // 3. Matrix Multiplication check: AB
  const productAB = multiplyMatrices(MATRIX_A, MATRIX_B);
  console.assert(productAB[0][0] === 4 && productAB[0][1] === 4, 'Product AB row 0 mismatch');
  console.assert(productAB[1][0] === 10 && productAB[1][1] === 8, 'Product AB row 1 mismatch');

  // 4. Matrix Multiplication check: BA
  const productBA = multiplyMatrices(MATRIX_B, MATRIX_A);
  console.assert(productBA[0][0] === 2 && productBA[0][1] === 4, 'Product BA row 0 mismatch');
  console.assert(productBA[1][0] === 7 && productBA[1][1] === 10, 'Product BA row 1 mismatch');

  // 5. Non-commutativity check
  console.assert(
    JSON.stringify(productAB) !== JSON.stringify(productBA),
    'Non-commutativity failed'
  );

  // 6. Cell step checks
  const step00 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 0, 0);
  console.assert(step00.sum === 4 && step00.pairs[0].product === 2 && step00.pairs[1].product === 2);

  const step01 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 0, 1);
  console.assert(step01.sum === 4 && step01.pairs[0].product === 0 && step01.pairs[1].product === 4);

  const step10 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 1, 0);
  console.assert(step10.sum === 10 && step10.pairs[0].product === 6 && step10.pairs[1].product === 4);

  const step11 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 1, 1);
  console.assert(step11.sum === 8 && step11.pairs[0].product === 0 && step11.pairs[1].product === 8);

  return true;
};
