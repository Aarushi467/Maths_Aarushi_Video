import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { DimensionLabel } from '../components/DimensionLabel';
import { CalculationPanel } from '../components/CalculationPanel';
import { EditorialCallout } from '../components/EditorialCallout';
import { CinematicWipe } from '../components/CinematicWipe';
import { LivingGeometry } from '../components/background/LivingGeometry';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';
import { getMultiplicationStepDetails } from '../mathematics/operations';

export const Scene04_MatrixMultiplication: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing segments (total: 3405 frames = 113.5 seconds)
  // Phase 0: Intro & Dimension Rule (frames 0 - 1230)
  // Phase 1: Cell (1, 1) calculation (frames 1230 - 1760)
  // Phase 2: Cell (1, 2) calculation (frames 1760 - 2200)
  // Phase 3: Cell (2, 1) calculation (frames 2200 - 2670)
  // Phase 4: Cell (2, 2) calculation (frames 2670 - 2970)
  // Phase 5: Assembly & Summary (frames 2970 - 3380)
  // Phase 6: Exit Wipe (frames 3380 - 3405)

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

  if (frame >= 1230 && frame < 1760) {
    activeStepIndex = 0; // c_11
    activeRow = 0;
    activeCol = 0;
    stepProgress = interpolate(frame, [1230, 1720], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 1760 && frame < 2200) {
    activeStepIndex = 1; // c_12
    activeRow = 0;
    activeCol = 1;
    stepProgress = interpolate(frame, [1760, 2160], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 2200 && frame < 2670) {
    activeStepIndex = 2; // c_21
    activeRow = 1;
    activeCol = 0;
    stepProgress = interpolate(frame, [2200, 2630], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 2670 && frame < 2970) {
    activeStepIndex = 3; // c_22
    activeRow = 1;
    activeCol = 1;
    stepProgress = interpolate(frame, [2670, 2930], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  } else if (frame >= 2970) {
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
      frame >= 1720 ? 4 : '?',
      frame >= 2160 ? 4 : '?',
    ],
    [
      frame >= 2630 ? 10 : '?',
      frame >= 2930 ? 8 : '?',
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
  if (frame >= 1720 && activeStepIndex === 0) cellHighlightsResult['0,0'] = 'signal_red';
  if (frame >= 2160 && activeStepIndex === 1) cellHighlightsResult['0,1'] = 'signal_red';
  if (frame >= 2630 && activeStepIndex === 2) cellHighlightsResult['1,0'] = 'signal_red';
  if (frame >= 2930 && activeStepIndex === 3) cellHighlightsResult['1,1'] = 'signal_red';
  if (activeStepIndex === 4) {
    cellHighlightsResult['0,0'] = 'signal_red';
    cellHighlightsResult['0,1'] = 'signal_red';
    cellHighlightsResult['1,0'] = 'signal_red';
    cellHighlightsResult['1,1'] = 'signal_red';
  }

  // Exit wipe transition at frame 3380-3405
  const exitWipe = interpolate(frame, [3380, 3405], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
      {/* Audio Cues */}
      <Sequence from={0} durationInFrames={30}><Audio src={staticFile('audio/whoosh.mp3')} volume={0.5} /></Sequence>
      <Sequence from={1230} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={1720} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.7} /></Sequence>
      <Sequence from={1760} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={2160} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.7} /></Sequence>
      <Sequence from={2200} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={2630} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.7} /></Sequence>
      <Sequence from={2670} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={2930} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.7} /></Sequence>
      <Sequence from={2970} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.9} /></Sequence>

      {/* Exit Wipe */}
      <CinematicWipe progress={exitWipe} type="dual-blade" />

      {/* Living Geometry Background Motion System */}
      <LivingGeometry sceneId="scene04" />

      {/* Registration Marks */}
      <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', top: 20, right: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>

      {/* Header */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="04"
          category="THE CENTERPIECE OPERATION"
          title="MATRIX MULTIPLICATION"
          subtitle="THE ROW-BY-COLUMN INNER PRODUCT DANCE"
        />
      </div>

      {/* Dimension Compatibility Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: COLORS.INK_BLACK,
          color: COLORS.BONE_WHITE,
          padding: '12px 24px',
          marginBottom: 20,
          boxShadow: `6px 6px 0px ${COLORS.SIGNAL_RED}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              letterSpacing: TYPOGRAPHY.letterSpacing.widest,
              color: COLORS.SIGNAL_RED,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
            }}
          >
            INNER DIMENSION LAW:
          </span>
          <DimensionLabel
            dimA={{ rows: 2, cols: 2 }}
            dimB={{ rows: 2, cols: 2 }}
            highlightInner={frame >= 800}
          />
        </div>

        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            color: COLORS.BONE_WHITE,
          }}
        >
          {activeStepIndex >= 0 && activeStepIndex <= 3
            ? `STEP ${activeStepIndex + 1} OF 4: COMPUTING ${activeLabel.toUpperCase()}`
            : activeStepIndex === 4
            ? 'ALL 4 ENTRIES COMPUTED SUCCESSFULLY'
            : 'COLUMNS OF A MUST EQUAL ROWS OF B'}
        </span>
      </div>

      {/* Main Interactive Stage: 3 Columns */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flex: 1,
          gap: 32,
        }}
      >
        {/* Left Column: Operand Matrices A and B */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '24px 28px',
            boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
          }}
        >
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
          <EditorialCallout
            category="CORE MECHANISM"
            headline="THE ROW-BY-COLUMN DOT PRODUCT"
            body="Each output entry is the dot product of Row i of Matrix A and Column j of Matrix B. Inner dimensions must match for terms to align."
            theme="dark"
            accentBorder
            maxWidth={440}
          />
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
                The resulting matrix AB = [[4, 4], [10, 8]] is not just numbers—it is the algebraic composition of the two linear operations.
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
