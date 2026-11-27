import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { CinematicWipe } from '../components/CinematicWipe';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';

export const Scene03_BasicOperations: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing: 1800 frames total (60 seconds)
  // Section 1: Matrix Addition A + B (frames 0 - 900)
  //   - Dimension Check: frames 0 - 250
  //   - Cell-by-cell additions: frames 250 - 750
  //   - Result hold: frames 750 - 900
  // Section 2: Scalar Multiplication 2A (frames 900 - 1800)
  //   - Intro scalar 2: frames 900 - 1100
  //   - Multiplying each cell: frames 1100 - 1600
  //   - Result hold: frames 1600 - 1775
  //   - Exit wipe: frames 1775 - 1800

  const isAddition = frame < 900;
  const sectionFrame = isAddition ? frame : frame - 900;

  const entrance = spring({ frame: sectionFrame, fps, config: DESIGN_TOKENS.springs.snappy });

  // Addition state
  let activeAddCell: string | null = null;
  let activeAddFormula = '';
  if (isAddition) {
    if (sectionFrame >= 250 && sectionFrame < 380) {
      activeAddCell = '0,0';
      activeAddFormula = '1 + 2 = 3';
    } else if (sectionFrame >= 380 && sectionFrame < 510) {
      activeAddCell = '0,1';
      activeAddFormula = '2 + 0 = 2';
    } else if (sectionFrame >= 510 && sectionFrame < 640) {
      activeAddCell = '1,0';
      activeAddFormula = '3 + 1 = 4';
    } else if (sectionFrame >= 640 && sectionFrame < 770) {
      activeAddCell = '1,1';
      activeAddFormula = '4 + 2 = 6';
    }
  }

  const additionOutput: (number | string)[][] = [
    [
      sectionFrame >= 350 ? 3 : '?',
      sectionFrame >= 480 ? 2 : '?',
    ],
    [
      sectionFrame >= 610 ? 4 : '?',
      sectionFrame >= 740 ? 6 : '?',
    ],
  ];

  // Scalar state
  let activeScalarCell: string | null = null;
  let activeScalarFormula = '';
  if (!isAddition) {
    if (sectionFrame >= 200 && sectionFrame < 320) {
      activeScalarCell = '0,0';
      activeScalarFormula = '2 × 1 = 2';
    } else if (sectionFrame >= 320 && sectionFrame < 440) {
      activeScalarCell = '0,1';
      activeScalarFormula = '2 × 2 = 4';
    } else if (sectionFrame >= 440 && sectionFrame < 560) {
      activeScalarCell = '1,0';
      activeScalarFormula = '2 × 3 = 6';
    } else if (sectionFrame >= 560 && sectionFrame < 680) {
      activeScalarCell = '1,1';
      activeScalarFormula = '2 × 4 = 8';
    }
  }

  const scalarOutput: (number | string)[][] = [
    [
      sectionFrame >= 300 ? 2 : '?',
      sectionFrame >= 420 ? 4 : '?',
    ],
    [
      sectionFrame >= 540 ? 6 : '?',
      sectionFrame >= 660 ? 8 : '?',
    ],
  ];

  const highlightsA: Record<string, 'signal_red' | 'ink_black' | 'stone_grey'> = {};
  const highlightsB: Record<string, 'signal_red' | 'ink_black' | 'stone_grey'> = {};
  const highlightsOut: Record<string, 'signal_red' | 'ink_black' | 'stone_grey'> = {};

  if (isAddition && activeAddCell) {
    highlightsA[activeAddCell] = 'signal_red';
    highlightsB[activeAddCell] = 'signal_red';
    highlightsOut[activeAddCell] = 'signal_red';
  } else if (!isAddition && activeScalarCell) {
    highlightsA[activeScalarCell] = 'signal_red';
    highlightsOut[activeScalarCell] = 'signal_red';
  }

  // Exit wipe transition at frame 1775-1800
  const exitWipe = interpolate(frame, [1775, 1800], [0, 1], {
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
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('audio/whoosh.mp3')} volume={0.5} />
      </Sequence>
      {isAddition && (
        <>
          <Sequence from={250} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={380} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={510} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={640} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
        </>
      )}
      {!isAddition && (
        <>
          <Sequence from={900} durationInFrames={30}><Audio src={staticFile('audio/whoosh.mp3')} volume={0.5} /></Sequence>
          <Sequence from={1100} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={1220} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={1340} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={1460} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
          <Sequence from={1600} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.8} /></Sequence>
        </>
      )}

      {/* Exit Wipe */}
      <CinematicWipe progress={exitWipe} type="dual-blade" />

      {/* Grid Pattern */}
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

      {/* Registration Marks */}
      <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', top: 20, right: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>

      {/* Header */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="03"
          category="ELEMENTARY OPERATIONS"
          title={isAddition ? 'MATRIX ADDITION' : 'SCALAR MULTIPLICATION'}
          subtitle={isAddition ? 'ENTRYWISE COMBINATION (A + B)' : 'UNIFORM SCALING (2A)'}
        />
      </div>

      {/* Operation Explanation Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: isAddition ? COLORS.INK_BLACK : COLORS.SIGNAL_RED,
          color: COLORS.BONE_WHITE,
          padding: '14px 24px',
          marginBottom: 20,
          boxShadow: `6px 6px 0px ${COLORS.INK_BLACK}`,
        }}
      >
        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            letterSpacing: TYPOGRAPHY.letterSpacing.wide,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
          }}
        >
          {isAddition ? 'CONDITION: DIMENSIONS MUST BE IDENTICAL' : 'RULE: SCALAR MULTIPLIES EVERY SINGLE ENTRY'}
        </span>

        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
          }}
        >
          {isAddition ? 'dim(A) = 2×2, dim(B) = 2×2 → VALID MATCH' : 'c = 2 → (2A)_ij = 2 × a_ij'}
        </span>
      </div>

      {/* Active Arithmetic Formula Callout */}
      {(activeAddFormula || activeScalarFormula) && (
        <div
          style={{
            alignSelf: 'center',
            backgroundColor: COLORS.BONE_WHITE,
            border: `3px solid ${COLORS.SIGNAL_RED}`,
            boxShadow: `4px 4px 0px ${COLORS.SIGNAL_RED}`,
            padding: '8px 24px',
            marginBottom: 12,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.subheading,
            fontWeight: TYPOGRAPHY.fontWeight.black,
            color: COLORS.SIGNAL_RED,
          }}
        >
          ACTIVE CALCULATION: {activeAddFormula || activeScalarFormula}
        </div>
      )}

      {/* Stage Layout */}
      {isAddition ? (
        /* Addition Stage: A + B = C */
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 36,
            flex: 1,
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '36px 48px',
            boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
          }}
        >
          <Matrix
            data={MATRIX_A}
            name="A"
            cellHighlights={highlightsA}
            entryWidth={96}
            entryHeight={96}
          />

          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.hero,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.SIGNAL_RED,
              margin: '0 8px',
            }}
          >
            +
          </span>

          <Matrix
            data={MATRIX_B}
            name="B"
            cellHighlights={highlightsB}
            entryWidth={96}
            entryHeight={96}
          />

          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.hero,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.INK_BLACK,
              margin: '0 8px',
            }}
          >
            =
          </span>

          <Matrix
            data={additionOutput as number[][]}
            name="A + B"
            cellHighlights={highlightsOut}
            bracketColor={COLORS.SIGNAL_RED}
            entryWidth={96}
            entryHeight={96}
          />
        </div>
      ) : (
        /* Scalar Multiplication Stage: 2 * A = 2A */
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
            flex: 1,
            backgroundColor: COLORS.BONE_WHITE,
            border: `4px solid ${COLORS.INK_BLACK}`,
            padding: '36px 48px',
            boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
          }}
        >
          {/* Big Scalar 2 */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: COLORS.SIGNAL_RED,
              color: COLORS.BONE_WHITE,
              padding: '24px 36px',
              border: `4px solid ${COLORS.INK_BLACK}`,
              boxShadow: `6px 6px 0px ${COLORS.INK_BLACK}`,
            }}
          >
            <span
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                marginBottom: 8,
              }}
            >
              SCALAR c
            </span>
            <span
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 84,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                lineHeight: 1,
              }}
            >
              2
            </span>
          </div>

          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.titleXL,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.INK_BLACK,
            }}
          >
            ×
          </span>

          <Matrix
            data={MATRIX_A}
            name="A"
            cellHighlights={highlightsA}
            entryWidth={96}
            entryHeight={96}
          />

          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.hero,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.INK_BLACK,
            }}
          >
            =
          </span>

          <Matrix
            data={scalarOutput as number[][]}
            name="2A"
            cellHighlights={highlightsOut}
            bracketColor={COLORS.SIGNAL_RED}
            entryWidth={96}
            entryHeight={96}
          />
        </div>
      )}
    </div>
  );
};
