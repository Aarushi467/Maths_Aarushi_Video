import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';

export const Scene02_MatrixIntroduction: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing breakdown (1200 frames = 40 seconds)
  // Phase 1: Definition & Matrix A appearance (frames 0 - 350)
  // Phase 2: Rows and Columns demonstration (frames 350 - 750)
  // Phase 3: Notation a_ij & Matrix B introduction (frames 750 - 1200)

  const entrance = spring({ frame, fps, config: DESIGN_TOKENS.springs.snappy });

  // Rows and Columns active phase
  const showRows = frame >= 350 && frame < 550;
  const showCols = frame >= 550 && frame < 750;

  // Active highlighted row or column
  const highlightedRow = showRows ? (frame < 450 ? 0 : 1) : null;
  const highlightedCol = showCols ? (frame < 650 ? 0 : 1) : null;

  // Entry notation focus (frames 750 - 1000)
  const isNotationPhase = frame >= 750;
  let activeEntryKey: string | null = null;
  if (frame >= 750 && frame < 820) activeEntryKey = '0,0'; // a11 = 1
  else if (frame >= 820 && frame < 890) activeEntryKey = '0,1'; // a12 = 2
  else if (frame >= 890 && frame < 960) activeEntryKey = '1,0'; // a21 = 3
  else if (frame >= 960 && frame < 1050) activeEntryKey = '1,1'; // a22 = 4

  const cellHighlightsA: Record<string, 'signal_red' | 'ink_black' | 'stone_grey'> = {};
  if (activeEntryKey) {
    cellHighlightsA[activeEntryKey] = 'signal_red';
  }

  // Matrix B entrance at frame 1020
  const matrixBEntrance = spring({
    frame: frame - 1020,
    fps,
    config: DESIGN_TOKENS.springs.snappy,
  });

  return (
    <div
      style={{
        width: GRID.canvasWidth,
        height: GRID.canvasHeight,
        backgroundColor: COLORS.BONE_WHITE,
        padding: `${GRID.marginY}px ${GRID.marginX}px`,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Grid Pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `linear-gradient(to right, rgba(165, 164, 156, 0.12) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(165, 164, 156, 0.12) 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
          pointerEvents: 'none',
        }}
      />

      {/* Header */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="02"
          category="FOUNDATIONAL ANATOMY"
          title="MEET THE MATRIX"
          subtitle="ROWS, COLUMNS, ENTRIES & DIMENSIONS"
        />
      </div>

      {/* Main Content Layout */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flex: 1,
          gap: 48,
        }}
      >
        {/* Left Side: Editorial Definition & Rules */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: 640,
            gap: 24,
          }}
        >
          {/* Formal Definition Card */}
          <div
            style={{
              backgroundColor: COLORS.BONE_WHITE,
              border: `4px solid ${COLORS.INK_BLACK}`,
              padding: '28px 32px',
              boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
            }}
          >
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                color: COLORS.SIGNAL_RED,
                letterSpacing: TYPOGRAPHY.letterSpacing.widest,
                marginBottom: 10,
              }}
            >
              FORMAL DEFINITION
            </div>
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.display,
                fontSize: TYPOGRAPHY.fontSize.headingM,
                fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                color: COLORS.INK_BLACK,
                lineHeight: 1.25,
                marginBottom: 16,
              }}
            >
              A RECTANGULAR ARRANGEMENT OF NUMBERS INTO ROWS AND COLUMNS.
            </div>
            <p
              style={{
                margin: 0,
                fontFamily: TYPOGRAPHY.fontFamily.body,
                fontSize: TYPOGRAPHY.fontSize.body,
                color: COLORS.INK_BLACK,
                lineHeight: 1.4,
              }}
            >
              Matrices encapsulate collections of numbers into a single structured mathematical entity that can transform space and represent linear relationships.
            </p>
          </div>

          {/* Dynamic Explanatory Callout */}
          <div
            style={{
              backgroundColor: COLORS.INK_BLACK,
              color: COLORS.BONE_WHITE,
              padding: '24px 32px',
              borderLeft: `8px solid ${COLORS.SIGNAL_RED}`,
            }}
          >
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                color: COLORS.STONE_GREY,
                marginBottom: 8,
              }}
            >
              {showRows ? 'DIRECTION: HORIZONTAL' : showCols ? 'DIRECTION: VERTICAL' : isNotationPhase ? 'COORDINATES: (ROW, COL)' : 'DIMENSIONS: m × n'}
            </div>
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.display,
                fontSize: TYPOGRAPHY.fontSize.subheading,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                lineHeight: 1.3,
              }}
            >
              {showRows && `Row ${highlightedRow! + 1} extends horizontally across all columns.`}
              {showCols && `Column ${highlightedCol! + 1} runs vertically across all rows.`}
              {isNotationPhase && activeEntryKey && `Entry a_${parseInt(activeEntryKey[0]) + 1}${parseInt(activeEntryKey[2]) + 1} represents Row ${parseInt(activeEntryKey[0]) + 1}, Column ${parseInt(activeEntryKey[2]) + 1}.`}
              {!showRows && !showCols && !isNotationPhase && 'The dimension m × n states: m rows by n columns. First rows, then columns.'}
            </div>
          </div>

          {/* Dimension Comparison Badges */}
          <div style={{ display: 'flex', gap: 16 }}>
            <div
              style={{
                padding: '12px 18px',
                border: `2px solid ${COLORS.INK_BLACK}`,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                backgroundColor: COLORS.BONE_WHITE,
              }}
            >
              SQUARE: 2 × 2
            </div>
            <div
              style={{
                padding: '12px 18px',
                border: `2px solid ${COLORS.STONE_GREY}`,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                color: COLORS.STONE_GREY,
                backgroundColor: COLORS.BONE_WHITE,
              }}
            >
              RECTANGULAR: 2 × 3
            </div>
            <div
              style={{
                padding: '12px 18px',
                border: `2px solid ${COLORS.STONE_GREY}`,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                color: COLORS.STONE_GREY,
                backgroundColor: COLORS.BONE_WHITE,
              }}
            >
              COLUMN VECTOR: 3 × 1
            </div>
          </div>
        </div>

        {/* Right Side: The Matrices Stage */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 48,
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '48px 56px',
            boxShadow: `10px 10px 0px ${COLORS.INK_BLACK}`,
          }}
        >
          {/* Matrix A */}
          <Matrix
            data={MATRIX_A}
            name="MATRIX A"
            highlightedRow={highlightedRow}
            highlightedCol={highlightedCol}
            cellHighlights={cellHighlightsA}
            subscriptsPrefix="a"
            entryWidth={104}
            entryHeight={104}
          />

          {/* Matrix B (Docking in) */}
          {frame >= 1000 && (
            <div
              style={{
                opacity: matrixBEntrance,
                transform: `translateX(${(1 - matrixBEntrance) * 40}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 32,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.headingM,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  color: COLORS.STONE_GREY,
                }}
              >
                AND
              </span>

              <Matrix
                data={MATRIX_B}
                name="MATRIX B"
                subscriptsPrefix="b"
                entryWidth={104}
                entryHeight={104}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
