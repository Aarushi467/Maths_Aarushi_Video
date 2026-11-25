import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';
import { Matrix } from '../components/Matrix';
import { MATRIX_A, MATRIX_B } from '../mathematics/matrices';
import { addMatrices, scalarMultiply, multiplyMatrices } from '../mathematics/operations';

export const Scene05_Interpretation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing: 1200 frames (40 seconds)
  // Part 1: Structural comparison of the 3 operations (frames 0 - 600)
  // Part 2: Non-commutativity proof AB != BA (frames 600 - 1200)

  const entrance = spring({ frame, fps, config: DESIGN_TOKENS.springs.snappy });
  const isCommutativityPhase = frame >= 600;

  // Precomputed matrices
  const sumAB = addMatrices(MATRIX_A, MATRIX_B);
  const scaled2A = scalarMultiply(2, MATRIX_A);
  const productAB = multiplyMatrices(MATRIX_A, MATRIX_B);
  const productBA = multiplyMatrices(MATRIX_B, MATRIX_A);

  const stampSpring = spring({
    frame: frame - 850,
    fps,
    config: DESIGN_TOKENS.springs.punchy,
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

      {/* Header */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="05"
          category="THEORETICAL INSIGHT"
          title="INTERPRETATION & PROPERTIES"
          subtitle={isCommutativityPhase ? 'NON-COMMUTATIVITY: AB ≠ BA' : 'COMPARING THE THREE OPERATIONS'}
        />
      </div>

      {!isCommutativityPhase ? (
        /* Part 1: The Three Operations Side-by-Side */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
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
                padding: '28px 24px',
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

              <Matrix data={sumAB} entryWidth={72} entryHeight={72} />

              <div
                style={{
                  marginTop: 20,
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
                padding: '28px 24px',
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

              <Matrix data={scaled2A} entryWidth={72} entryHeight={72} />

              <div
                style={{
                  marginTop: 20,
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
                padding: '28px 24px',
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

              <Matrix data={productAB} bracketColor={COLORS.SIGNAL_RED} entryWidth={72} entryHeight={72} />

              <div
                style={{
                  marginTop: 20,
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
      ) : (
        /* Part 2: Non-Commutativity Demonstration AB != BA */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            gap: 36,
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
                padding: '32px 40px',
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.subheading,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  color: COLORS.SIGNAL_RED,
                  marginBottom: 16,
                }}
              >
                AB (A FIRST, THEN B)
              </span>
              <Matrix data={productAB} name="AB" entryWidth={96} entryHeight={96} />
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
                padding: '32px 40px',
                boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              }}
            >
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.mono,
                  fontSize: TYPOGRAPHY.fontSize.subheading,
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  color: COLORS.INK_BLACK,
                  marginBottom: 16,
                }}
              >
                BA (B FIRST, THEN A)
              </span>
              <Matrix data={productBA} name="BA" entryWidth={96} entryHeight={96} />
            </div>
          </div>

          {/* Stamp Banner */}
          {frame >= 850 && (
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
              CRUCIAL PROPERTY: MATRIX MULTIPLICATION IS NOT COMMUTATIVE
            </div>
          )}
        </div>
      )}
    </div>
  );
};
