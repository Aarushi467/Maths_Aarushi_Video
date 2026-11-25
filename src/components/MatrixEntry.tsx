import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';

export type EntryHighlightStyle = 'none' | 'signal_red' | 'ink_black' | 'stone_grey' | 'subtle_red';

interface MatrixEntryProps {
  value: number | string;
  subscript?: string;
  highlight?: EntryHighlightStyle;
  width?: number;
  height?: number;
  fontSize?: number;
  scale?: number;
  opacity?: number;
}

export const MatrixEntry: React.FC<MatrixEntryProps> = ({
  value,
  subscript,
  highlight = 'none',
  width = 96,
  height = 96,
  fontSize = TYPOGRAPHY.fontSize.matrixNumeral,
  scale = 1,
  opacity = 1,
}) => {
  let bgColor: string = 'transparent';
  let textColor: string = COLORS.INK_BLACK;
  let borderColor: string = 'transparent';

  if (highlight === 'signal_red') {
    bgColor = COLORS.SIGNAL_RED;
    textColor = COLORS.BONE_WHITE;
    borderColor = COLORS.INK_BLACK;
  } else if (highlight === 'ink_black') {
    bgColor = COLORS.INK_BLACK;
    textColor = COLORS.BONE_WHITE;
    borderColor = COLORS.INK_BLACK;
  } else if (highlight === 'stone_grey') {
    bgColor = '#E5E2D9';
    textColor = COLORS.STONE_GREY;
    borderColor = COLORS.STONE_GREY;
  } else if (highlight === 'subtle_red') {
    bgColor = '#F8D7DA';
    textColor = COLORS.SIGNAL_RED;
    borderColor = COLORS.SIGNAL_RED;
  }

  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgColor,
        border: `3px solid ${borderColor}`,
        position: 'relative',
        transform: `scale(${scale})`,
        opacity,
        boxSizing: 'border-box',
        transition: 'none',
      }}
    >
      <span
        style={{
          fontFamily: TYPOGRAPHY.fontFamily.mono,
          fontSize,
          fontWeight: TYPOGRAPHY.fontWeight.bold,
          color: textColor,
          lineHeight: 1,
        }}
      >
        {value}
      </span>
      {subscript && (
        <span
          style={{
            position: 'absolute',
            bottom: 4,
            right: 8,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.semiBold,
            color: highlight === 'signal_red' ? COLORS.BONE_WHITE : COLORS.STONE_GREY,
          }}
        >
          {subscript}
        </span>
      )}
    </div>
  );
};
