import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { DimensionLabel } from '../components/DimensionLabel';
import { CalculationPanel } from '../components/CalculationPanel';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';
import { getMultiplicationStepDetails } from '../mathematics/operations';

export const Scene04_MatrixMultiplication: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing segments (total: 3150 frames = 105 seconds)
  // Phase 0: Intro & Dimension Rule (frames 0 - 300)
  // Phase 1: Cell (1, 1) calculation (frames 300 - 950)
  // Phase 2: Cell (1, 2) calculation (frames 950 - 1600)
  // Phase 3: Cell (2, 1) calculation (frames 1600 - 2250)
  // Phase 4: Cell (2, 2) calculation (frames 2250 - 2900)
  // Phase 5: Assembly & Summary (frames 2900 - 3150)

  // Spring entrances
  const entrance = spring({
    frame,
    fps,
    config: DESIGN_TOKENS.springs.snappy,
  });

  // Active step calculation
  let activeStepIndex = -1;
  let stepProgress = 0;
  let activeRow: number | null = null;
  let activeCol: number | null = null;

  if (frame >= 300 && frame < 950) {
    activeStepIndex = 0; // c_11
    activeRow = 0;
    activeCol = 0;
    stepProgress = interpolate(frame, [300, 900], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 950 && frame < 1600) {
    activeStepIndex = 1; // c_12
    activeRow = 0;
    activeCol = 1;
    stepProgress = interpolate(frame, [950, 1550], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 1600 && frame < 2250) {
    activeStepIndex = 2; // c_21
    activeRow = 1;
    activeCol = 0;
    stepProgress = interpolate(frame, [1600, 2200], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 2250 && frame < 2900) {
    activeStepIndex = 3; // c_22
    activeRow = 1;
    activeCol = 1;
    stepProgress = interpolate(frame, [2250, 2850], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 2900) {
    activeStepIndex = 4; // Complete assembly
  }

  // Precomputed step math
  const step0 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 0, 0); // c11 = 4
  const step1 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 0, 1); // c12 = 4
  const step2 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 1, 0); // c21 = 10
  const step3 = getMultiplicationStepDetails(MATRIX_A, MATRIX_B, 1, 1); // c22 = 8

  // Output matrix cells revealed progressively
  const outputData: (string | number)[][] = [
    [
      frame >= 850 ? 4 : '?',
      frame >= 1500 ? 4 : '?',
    ],
    [
      frame >= 2150 ? 10 : '?',
      frame >= 2800 ? 8 : '?',
    ],
  ];

  // Active step for CalculationPanel
  const activeStep =
    activeStepIndex === 0
      ? step0
      : activeStepIndex === 1
      ? step1
      : activeStepIndex === 2
      ? step2
      : step3;

  const outputLabels = ['c₁₁', 'c₁₂', 'c₂₁', 'c₂₂'];
  const activeLabel = outputLabels[Math.min(activeStepIndex, 3)] || 'c_ij';

  // Output cell highlights
  const cellHighlightsResult: Record<string, 'signal_red' | 'ink_black' | 'stone_grey'> = {};
  if (frame >= 850 && activeStepIndex === 0) cellHighlightsResult['0,0'] = 'signal_red';
  if (frame >= 1500 && activeStepIndex === 1) cellHighlightsResult['0,1'] = 'signal_red';
  if (frame >= 2150 && activeStepIndex === 2) cellHighlightsResult['1,0'] = 'signal_red';
  if (frame >= 2800 && activeStepIndex === 3) cellHighlightsResult['1,1'] = 'signal_red';
  if (activeStepIndex === 4) {
    cellHighlightsResult['0,0'] = 'signal_red';
    cellHighlightsResult['0,1'] = 'signal_red';
    cellHighlightsResult['1,0'] = 'signal_red';
    cellHighlightsResult['1,1'] = 'signal_red';
  }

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
      {/* Neo-Brutalist Grid Background Overlay */}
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

      {/* Header Banner */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="04"
          category="THE MAIN EVENT"
          title="MATRIX MULTIPLICATION"
          subtitle="ROW-BY-COLUMN INNER PRODUCTS"
        />
      </div>

      {/* Dimension Compatibility Sub-bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 32,
          opacity: interpolate(frame, [10, 40], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      >
        <DimensionLabel
          dimA={{ rows: 2, cols: 2 }}
          dimB={{ rows: 2, cols: 2 }}
          highlightInner={frame >= 60}
        />

        <div
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            color: COLORS.INK_BLACK,
            backgroundColor: '#E5E2D9',
            padding: '8px 16px',
            border: `2px solid ${COLORS.INK_BLACK}`,
          }}
        >
          STEP {Math.max(1, Math.min(activeStepIndex + 1, 4))} OF 4 // CELL EVALUATION
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flex: 1,
          gap: 40,
        }}
      >
        {/* Left Column: Matrices A and B Side by Side */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '32px 36px',
            boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
          }}
        >
          <div
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              letterSpacing: TYPOGRAPHY.letterSpacing.wide,
              color: COLORS.STONE_GREY,
              textTransform: 'uppercase',
            }}
          >
            INPUT MATRICES (2 × 2)
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {/* Matrix A */}
            <Matrix
              data={MATRIX_A}
              name="A"
              highlightedRow={activeRow}
              subscriptsPrefix="a"
              entryWidth={88}
              entryHeight={88}
            />

            <span
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.headingM,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                color: COLORS.INK_BLACK,
              }}
            >
              ×
            </span>

            {/* Matrix B */}
            <Matrix
              data={MATRIX_B}
              name="B"
              highlightedCol={activeCol}
              subscriptsPrefix="b"
              entryWidth={88}
              entryHeight={88}
            />
          </div>

          {/* Educational Note */}
          <div
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.body,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.medium,
              color: COLORS.INK_BLACK,
              borderTop: `2px solid ${COLORS.STONE_GREY}`,
              paddingTop: 14,
              maxWidth: 420,
              lineHeight: 1.4,
            }}
          >
            Each output entry is the <strong>dot product</strong> of Row <span style={{ color: COLORS.SIGNAL_RED }}>i</span> of A and Column <span style={{ color: COLORS.INK_BLACK, fontWeight: 'bold' }}>j</span> of B.
          </div>
        </div>

        {/* Center: Live Calculation Theater */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            alignItems: 'center',
          }}
        >
          {activeStepIndex >= 0 && activeStepIndex <= 3 && (
            <CalculationPanel
              step={activeStep}
              progress={stepProgress}
              outputLabel={activeLabel}
            />
          )}

          {activeStepIndex === 4 && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                padding: '36px 48px',
                border: `4px solid ${COLORS.INK_BLACK}`,
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
                textAlign: 'center',
                maxWidth: 580,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  letterSpacing: TYPOGRAPHY.letterSpacing.widest,
                  marginBottom: 12,
                }}
              >
                COMPUTATION COMPLETE
              </span>
              <h2
                style={{
                  margin: '0 0 16px 0',
                  fontFamily: TYPOGRAPHY.fontFamily.display,
                  fontSize: TYPOGRAPHY.fontSize.titleL,
                  fontWeight: TYPOGRAPHY.fontWeight.black,
                  lineHeight: 1.1,
                }}
              >
                ALL 4 CELLS CALCULATED
              </h2>
              <p
                style={{
                  margin: 0,
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.body,
                  lineHeight: 1.4,
                }}
              >
                The resulting matrix AB is not just numbers—it is the composition of the two linear operations.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Output Matrix Assembly */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '32px 36px',
            boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
            minWidth: 320,
          }}
        >
          <div
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              letterSpacing: TYPOGRAPHY.letterSpacing.wide,
              color: COLORS.SIGNAL_RED,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            OUTPUT MATRIX C = AB
          </div>

          <Matrix
            data={outputData as number[][]}
            name="AB"
            cellHighlights={cellHighlightsResult}
            bracketColor={activeStepIndex === 4 ? COLORS.SIGNAL_RED : COLORS.INK_BLACK}
            subscriptsPrefix="c"
            entryWidth={88}
            entryHeight={88}
          />
        </div>
      </div>
    </div>
  );
};
