import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';

interface DimensionLabelProps {
  dimA: { rows: number; cols: number };
  dimB: { rows: number; cols: number };
  highlightInner?: boolean;
}

export const DimensionLabel: React.FC<DimensionLabelProps> = ({
  dimA,
  dimB,
  highlightInner = false,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '12px 24px',
        backgroundColor: COLORS.BONE_WHITE,
        border: `3px solid ${COLORS.INK_BLACK}`,
        fontFamily: TYPOGRAPHY.fontFamily.mono,
        fontSize: TYPOGRAPHY.fontSize.subheading,
        fontWeight: TYPOGRAPHY.fontWeight.bold,
      }}
    >
      {/* Matrix A dimension */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: COLORS.STONE_GREY }}>dim(A):</span>
        <span>{dimA.rows}</span>
        <span>×</span>
        <span
          style={{
            color: highlightInner ? COLORS.SIGNAL_RED : COLORS.INK_BLACK,
            backgroundColor: highlightInner ? '#F8D7DA' : 'transparent',
            padding: highlightInner ? '2px 8px' : 0,
            border: highlightInner ? `2px solid ${COLORS.SIGNAL_RED}` : 'none',
          }}
        >
          {dimA.cols}
        </span>
      </div>

      <span style={{ color: COLORS.STONE_GREY }}>•</span>

      {/* Matrix B dimension */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ color: COLORS.STONE_GREY }}>dim(B):</span>
        <span
          style={{
            color: highlightInner ? COLORS.SIGNAL_RED : COLORS.INK_BLACK,
            backgroundColor: highlightInner ? '#F8D7DA' : 'transparent',
            padding: highlightInner ? '2px 8px' : 0,
            border: highlightInner ? `2px solid ${COLORS.SIGNAL_RED}` : 'none',
          }}
        >
          {dimB.rows}
        </span>
        <span>×</span>
        <span>{dimB.cols}</span>
      </div>

      {highlightInner && (
        <div
          style={{
            marginLeft: 16,
            padding: '4px 12px',
            backgroundColor: COLORS.SIGNAL_RED,
            color: COLORS.BONE_WHITE,
            fontSize: TYPOGRAPHY.fontSize.micro,
            letterSpacing: TYPOGRAPHY.letterSpacing.wide,
          }}
        >
          INNER DIMS MATCH (2 = 2) → RESULT: {dimA.rows} × {dimB.cols}
        </div>
      )}
    </div>
  );
};
