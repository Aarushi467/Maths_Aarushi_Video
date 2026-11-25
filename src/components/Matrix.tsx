import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { MatrixBracket } from './MatrixBracket';
import { MatrixEntry, EntryHighlightStyle } from './MatrixEntry';
import { MatrixData, getDimensions, formatDimensions } from '../mathematics/matrices';

interface MatrixProps {
  data: MatrixData;
  name?: string;
  showDimensions?: boolean;
  highlightedRow?: number | null;
  highlightedCol?: number | null;
  cellHighlights?: Record<string, EntryHighlightStyle>; // "row,col" -> style
  bracketColor?: string;
  entryWidth?: number;
  entryHeight?: number;
  gap?: number;
  opacity?: number;
  scale?: number;
  subscriptsPrefix?: string;
}

export const Matrix: React.FC<MatrixProps> = ({
  data,
  name,
  showDimensions = true,
  highlightedRow = null,
  highlightedCol = null,
  cellHighlights = {},
  bracketColor = COLORS.INK_BLACK,
  entryWidth = 96,
  entryHeight = 96,
  gap = 16,
  opacity = 1,
  scale = 1,
  subscriptsPrefix,
}) => {
  const dims = getDimensions(data);
  const totalMatrixHeight = dims.rows * entryHeight + (dims.rows - 1) * gap;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Top Name Badge */}
      {name && (
        <div
          style={{
            marginBottom: 12,
            fontFamily: TYPOGRAPHY.fontFamily.display,
            fontSize: TYPOGRAPHY.fontSize.headingM,
            fontWeight: TYPOGRAPHY.fontWeight.extraBold,
            color: COLORS.INK_BLACK,
            letterSpacing: TYPOGRAPHY.letterSpacing.condensed,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{name}</span>
        </div>
      )}

      {/* Matrix Body with Brackets */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          position: 'relative',
        }}
      >
        <MatrixBracket
          side="left"
          height={totalMatrixHeight + 20}
          color={bracketColor}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap,
          }}
        >
          {data.map((row, r) => (
            <div
              key={`row-${r}`}
              style={{
                display: 'flex',
                gap,
                position: 'relative',
              }}
            >
              {row.map((val, c) => {
                const cellKey = `${r},${c}`;
                let highlight: EntryHighlightStyle = 'none';

                if (cellHighlights[cellKey]) {
                  highlight = cellHighlights[cellKey];
                } else if (highlightedRow === r) {
                  highlight = 'signal_red';
                } else if (highlightedCol === c) {
                  highlight = 'ink_black';
                }

                const subscript = subscriptsPrefix ? `${subscriptsPrefix}${r + 1}${c + 1}` : undefined;

                return (
                  <MatrixEntry
                    key={`cell-${r}-${c}`}
                    value={val}
                    subscript={subscript}
                    highlight={highlight}
                    width={entryWidth}
                    height={entryHeight}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <MatrixBracket
          side="right"
          height={totalMatrixHeight + 20}
          color={bracketColor}
        />
      </div>

      {/* Dimension Label */}
      {showDimensions && (
        <div
          style={{
            marginTop: 14,
            padding: '4px 12px',
            backgroundColor: COLORS.INK_BLACK,
            color: COLORS.BONE_WHITE,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            letterSpacing: TYPOGRAPHY.letterSpacing.wide,
          }}
        >
          {formatDimensions(dims)}
        </div>
      )}
    </div>
  );
};
