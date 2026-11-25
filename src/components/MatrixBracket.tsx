import React from 'react';
import { COLORS } from '../styles/colors';

interface MatrixBracketProps {
  side: 'left' | 'right';
  height: number;
  width?: number;
  thickness?: number;
  serifLength?: number;
  color?: string;
}

export const MatrixBracket: React.FC<MatrixBracketProps> = ({
  side,
  height,
  width = 24,
  thickness = 5,
  serifLength = 20,
  color = COLORS.INK_BLACK,
}) => {
  const isLeft = side === 'left';

  // SVG coordinates:
  // Left bracket: (serifLength, 0) -> (thickness/2, 0) -> (thickness/2, height) -> (serifLength, height)
  // Right bracket: (width - serifLength, 0) -> (width - thickness/2, 0) -> (width - thickness/2, height) -> (width - serifLength, height)
  const xVertical = isLeft ? thickness / 2 : width - thickness / 2;
  const xSerif = isLeft ? serifLength : width - serifLength;

  const pathD = isLeft
    ? `M ${xSerif} ${thickness / 2} L ${xVertical} ${thickness / 2} L ${xVertical} ${height - thickness / 2} L ${xSerif} ${height - thickness / 2}`
    : `M ${xSerif} ${thickness / 2} L ${xVertical} ${thickness / 2} L ${xVertical} ${height - thickness / 2} L ${xSerif} ${height - thickness / 2}`;

  return (
    <svg
      width={width}
      height={height}
      style={{ overflow: 'visible', flexShrink: 0 }}
    >
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
