import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { GeometricTransformation3D } from '../components/GeometricTransformation3D';
import { EditorialCallout } from '../components/EditorialCallout';
import { CinematicWipe } from '../components/CinematicWipe';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';
import { addMatrices, scalarMultiply, multiplyMatrices } from '../mathematics/operations';

export const Scene05_Interpretation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing: 1200 frames total (40 seconds)
  // Phase 1 (frames 0 - 450): 3-Way Operations Comparison
  // Phase 2 (frames 450 - 850): Geometric Transformation Visualizer (R3F/3D Isometric projection)
  // Phase 3 (frames 850 - 1175): Non-Commutativity Proof AB != BA
  // Phase 4 (frames 1175 - 1200): Exit Wipe

  const entrance = spring({ frame, fps, config: DESIGN_TOKENS.springs.snappy });

  // Phase selection
  const isPhase1 = frame < 450;
  const isPhase2 = frame >= 450 && frame < 850;
  const isPhase3 = frame >= 850;

  // Precomputed matrices
  const sumAB = addMatrices(MATRIX_A, MATRIX_B);
  const scaled2A = scalarMultiply(2, MATRIX_A);
  const productAB = multiplyMatrices(MATRIX_A, MATRIX_B);
  const productBA = multiplyMatrices(MATRIX_B, MATRIX_A);

  // Geometric 3D transformation progress (frames 480 - 750)
  const geomProgress = interpolate(frame, [480, 750], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stamp spring for non-commutativity
  const stampSpring = spring({
    frame: frame - 1000,
    fps,
    config: DESIGN_TOKENS.springs.punchy,
  });

  // Exit wipe transition at frame 1175-1200
  const exitWipe = interpolate(frame, [1175, 1200], [0, 1], {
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
      <Sequence from={450} durationInFrames={30}><Audio src={staticFile('audio/whoosh.mp3')} volume={0.6} /></Sequence>
      <Sequence from={850} durationInFrames={30}><Audio src={staticFile('audio/whoosh.mp3')} volume={0.6} /></Sequence>
      <Sequence from={1000} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.9} /></Sequence>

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
          sceneNumber="05"
          category="THEORETICAL INSIGHT"
          title="INTERPRETATION & PROPERTIES"
          subtitle={
            isPhase1
              ? 'COMPARING THE THREE OPERATIONS'
              : isPhase2
              ? 'GEOMETRIC SPACE TRANSFORMATION'
              : 'NON-COMMUTATIVITY: AB ≠ BA'
          }
        />
      </div>

      {/* Phase 1: 3-Way Operation Comparison */}
      {isPhase1 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            flex: 1,
          }}
        >
          <div
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.display,
              fontSize: TYPOGRAPHY.fontSize.headingM,
              fontWeight: TYPOGRAPHY.fontWeight.extraBold,
              color: COLORS.INK_BLACK,
            }}
          >
            THREE DISTINCT WAYS MATRICES INTERACT
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 32,
              flex: 1,
            }}
          >
            {/* Card 1: Addition */}
            <div
              style={{
                backgroundColor: COLORS.BONE_WHITE,
                border: `4px solid ${COLORS.INK_BLACK}`,
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: `6px 6px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  backgroundColor: COLORS.INK_BLACK,
                  color: COLORS.BONE_WHITE,
                  padding: '4px 12px',
                  marginBottom: 16,
                }}
              >
                01 // ADDITION (A + B)
              </span>
              <Matrix data={sumAB} entryWidth={68} entryHeight={68} />
              <div
                style={{
                  marginTop: 18,
                  textAlign: 'center',
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  color: COLORS.INK_BLACK,
                  lineHeight: 1.4,
                }}
              >
                <strong>Entrywise:</strong> Independent scalar additions. Requires matching dimensions.
              </div>
            </div>

            {/* Card 2: Scalar Multiplication */}
            <div
              style={{
                backgroundColor: COLORS.BONE_WHITE,
                border: `4px solid ${COLORS.INK_BLACK}`,
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: `6px 6px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  backgroundColor: COLORS.INK_BLACK,
                  color: COLORS.BONE_WHITE,
                  padding: '4px 12px',
                  marginBottom: 16,
                }}
              >
                02 // SCALAR MULTIPLICATION (2A)
              </span>
              <Matrix data={scaled2A} entryWidth={68} entryHeight={68} />
              <div
                style={{
                  marginTop: 18,
                  textAlign: 'center',
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  color: COLORS.INK_BLACK,
                  lineHeight: 1.4,
                }}
              >
                <strong>Uniform Scaling:</strong> Scales every entry uniformly. Preserves grid proportions.
              </div>
            </div>

            {/* Card 3: Matrix Multiplication */}
            <div
              style={{
                backgroundColor: COLORS.BONE_WHITE,
                border: `4px solid ${COLORS.SIGNAL_RED}`,
                padding: '24px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: `6px 6px 0px ${COLORS.SIGNAL_RED}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  backgroundColor: COLORS.SIGNAL_RED,
                  color: COLORS.BONE_WHITE,
                  padding: '4px 12px',
                  marginBottom: 16,
                }}
              >
                03 // MATRIX MULTIPLICATION (AB)
              </span>
              <Matrix data={productAB} bracketColor={COLORS.SIGNAL_RED} entryWidth={68} entryHeight={68} />
              <div
                style={{
                  marginTop: 18,
                  textAlign: 'center',
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.micro,
                  color: COLORS.INK_BLACK,
                  lineHeight: 1.4,
                }}
              >
                <strong>Row-by-Column:</strong> Composition of linear geometric transformations.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phase 2: Isometric 3D Geometric Space Transformation */}
      {isPhase2 && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flex: 1,
            gap: 40,
          }}
        >
          {/* Left: Geometric 3D Coordinate Plane */}
          <GeometricTransformation3D
            matrix={MATRIX_A}
            progress={geomProgress}
            width={640}
            height={460}
            label="MATRIX A AS A GEOMETRIC TRANSFORMATION"
          />

          {/* Right: Editorial Explanation of the Columns */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 560 }}>
            <EditorialCallout
              category="THE GEOMETRIC AXIOM"
              headline="COLUMNS TELL YOU WHERE BASIS VECTORS LAND"
              body="A matrix is not merely a grid of numbers. Column 1 shows where basis vector i-hat (1, 0) lands: [1, 3]. Column 2 shows where basis vector j-hat (0, 1) lands: [2, 4]."
              theme="dark"
              accentBorder
            />

            <EditorialCallout
              category="WHY ROW-BY-COLUMN?"
              headline="AB MEANS: APPLY B FIRST, THEN APPLY A"
              body="Multiplying two matrices AB is the algebraic composition of both geometric transformations. The output column is what happens to space after both steps!"
              theme="light"
            />
          </div>
        </div>
      )}

      {/* Phase 3: Non-Commutativity Proof AB != BA */}
      {isPhase3 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            gap: 32,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 64 }}>
            {/* AB */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: COLORS.BONE_WHITE,
                border: `4px solid ${COLORS.INK_BLACK}`,
                padding: '28px 36px',
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.subheading,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  color: COLORS.SIGNAL_RED,
                  marginBottom: 14,
                }}
              >
                AB (A FIRST, THEN B)
              </span>
              <Matrix data={productAB} name="AB" entryWidth={88} entryHeight={88} />
            </div>

            {/* NOT EQUAL SYMBOL */}
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 96,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                color: COLORS.SIGNAL_RED,
              }}
            >
              ≠
            </div>

            {/* BA */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                backgroundColor: COLORS.BONE_WHITE,
                border: `4px solid ${COLORS.INK_BLACK}`,
                padding: '28px 36px',
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.subheading,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  color: COLORS.INK_BLACK,
                  marginBottom: 14,
                }}
              >
                BA (B FIRST, THEN A)
              </span>
              <Matrix data={productBA} name="BA" entryWidth={88} entryHeight={88} />
            </div>
          </div>

          {/* Warning Stamp Banner */}
          {frame >= 1000 && (
            <div
              style={{
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                padding: '16px 36px',
                border: `4px solid ${COLORS.INK_BLACK}`,
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
                fontFamily: TYPOGRAPHY.fontFamily.display,
                fontSize: TYPOGRAPHY.fontSize.headingM,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                letterSpacing: TYPOGRAPHY.letterSpacing.condensed,
                transform: `scale(${stampSpring}) rotate(-2deg)`,
              }}
            >
              CRUCIAL PROPERTY: MATRIX MULTIPLICATION IS NOT COMMUTATIVE (AB ≠ BA)
            </div>
          )}
        </div>
      )}
    </div>
  );
};
