import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { CellMultiplicationStep } from '../mathematics/operations';

interface CalculationPanelProps {
  step: CellMultiplicationStep;
  progress: number; // 0 to 1
  outputLabel: string;
}

export const CalculationPanel: React.FC<CalculationPanelProps> = ({
  step,
  progress,
  outputLabel,
}) => {
  // progress 0 - 0.3: show row and col vector meeting
  // progress 0.3 - 0.6: show expanded products: (a1*b1) + (a2*b2)
  // progress 0.6 - 0.8: show intermediate sum: p1 + p2
  // progress 0.8 - 1.0: reveal final sum = C_ij
  const showVectors = progress >= 0.1;
  const showPairwise = progress >= 0.3;
  const showIntermediate = progress >= 0.6;
  const showResult = progress >= 0.8;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: COLORS.BONE_WHITE,
        border: `4px solid ${COLORS.INK_BLACK}`,
        padding: '24px 32px',
        minWidth: 540,
        boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
        boxSizing: 'border-box',
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `2px solid ${COLORS.INK_BLACK}`,
          paddingBottom: 12,
          marginBottom: 20,
        }}
      >
        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            letterSpacing: TYPOGRAPHY.letterSpacing.widest,
            color: COLORS.SIGNAL_RED,
          }}
        >
          ACTIVE INNER PRODUCT // {outputLabel}
        </span>
        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.semiBold,
            color: COLORS.STONE_GREY,
          }}
        >
          ROW {step.outputRow + 1} × COL {step.outputCol + 1}
        </span>
      </div>

      {/* Row & Column meeting representation */}
      {showVectors && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 20,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.calcMath,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
          }}
        >
          {/* Row A vector */}
          <div
            style={{
              padding: '6px 14px',
              backgroundColor: COLORS.SIGNAL_RED,
              color: COLORS.BONE_WHITE,
              display: 'flex',
              gap: 12,
            }}
          >
            <span>[{step.rowA.join(', ')}]</span>
          </div>

          <span style={{ color: COLORS.INK_BLACK }}>•</span>

          {/* Col B vector */}
          <div
            style={{
              padding: '6px 14px',
              backgroundColor: COLORS.INK_BLACK,
              color: COLORS.BONE_WHITE,
              display: 'flex',
              gap: 12,
            }}
          >
            <span>[{step.colB.join(', ')}]^T</span>
          </div>
        </div>
      )}

      {/* Expanded arithmetic expression */}
      {showPairwise && (
        <div
          style={{
            marginBottom: 16,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.calcMath,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            color: COLORS.INK_BLACK,
          }}
        >
          = {step.expression}
        </div>
      )}

      {/* Intermediate evaluation */}
      {showIntermediate && (
        <div
          style={{
            marginBottom: 16,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.calcMath,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            color: COLORS.STONE_GREY,
          }}
        >
          = {step.intermediateExpression}
        </div>
      )}

      {/* Final cell value */}
      {showResult && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: COLORS.INK_BLACK,
            color: COLORS.BONE_WHITE,
            padding: '12px 20px',
            marginTop: 8,
          }}
        >
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.subheading,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
            }}
          >
            {outputLabel} =
          </span>
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.titleL,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.SIGNAL_RED,
            }}
          >
            {step.sum}
          </span>
        </div>
      )}
    </div>
  );
};
