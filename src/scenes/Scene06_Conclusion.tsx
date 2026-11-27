import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { HeaderBanner } from '../components/HeaderBanner';

export const Scene06_Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timing: 750 frames (25 seconds)
  // Part 1: Three Takeaway Cards (frames 0 - 450)
  // Part 2: Hero Aphorism & Production Credits (frames 450 - 750)
  // Final smooth fade (frames 720 - 750)

  const entrance = spring({ frame, fps, config: DESIGN_TOKENS.springs.snappy });

  const card1 = spring({ frame: frame - 30, fps, config: DESIGN_TOKENS.springs.snappy });
  const card2 = spring({ frame: frame - 90, fps, config: DESIGN_TOKENS.springs.snappy });
  const card3 = spring({ frame: frame - 150, fps, config: DESIGN_TOKENS.springs.snappy });

  const isCredits = frame >= 450;
  const creditsEntrance = spring({
    frame: frame - 450,
    fps,
    config: DESIGN_TOKENS.springs.snappy,
  });

  const finalFade = interpolate(frame, [720, 750], [1, 0], {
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
        opacity: finalFade,
      }}
    >
      {/* Audio Cues */}
      <Sequence from={0} durationInFrames={30}><Audio src={staticFile('audio/whoosh.mp3')} volume={0.5} /></Sequence>
      <Sequence from={30} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={90} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={150} durationInFrames={30}><Audio src={staticFile('audio/snap.mp3')} volume={0.6} /></Sequence>
      <Sequence from={450} durationInFrames={30}><Audio src={staticFile('audio/stamp.mp3')} volume={0.9} /></Sequence>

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

      {/* Registration Marks */}
      <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', top: 20, right: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>

      {/* Header */}
      <div style={{ transform: `translateY(${(1 - entrance) * -30}px)`, opacity: entrance }}>
        <HeaderBanner
          sceneNumber="06"
          category="SYNTHESIS"
          title="THE FINAL TAKEAWAY"
          subtitle="MATHEMATICAL STRUCTURE IN ACTION"
        />
      </div>

      {!isCredits ? (
        /* Takeaway Cards Stage */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            flex: 1,
            justifyContent: 'center',
          }}
        >
          {/* Takeaway 01 */}
          <div
            style={{
              backgroundColor: COLORS.BONE_WHITE,
              border: `4px solid ${COLORS.INK_BLACK}`,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              opacity: card1,
              transform: `translateX(${(1 - card1) * -40}px)`,
            }}
          >
            <span
              style={{
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.titleL,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                padding: '6px 16px',
              }}
            >
              01
            </span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.display,
                  fontSize: TYPOGRAPHY.fontSize.headingM,
                  fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                  color: COLORS.INK_BLACK,
                }}
              >
                A MATRIX ORGANIZES NUMBERS INTO ROWS AND COLUMNS.
              </span>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.body,
                  color: COLORS.STONE_GREY,
                }}
              >
                Dimensions m × n define the capacity and geometry of the object.
              </span>
            </div>
          </div>

          {/* Takeaway 02 */}
          <div
            style={{
              backgroundColor: COLORS.BONE_WHITE,
              border: `4px solid ${COLORS.INK_BLACK}`,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
              opacity: card2,
              transform: `translateX(${(1 - card2) * -40}px)`,
            }}
          >
            <span
              style={{
                backgroundColor: COLORS.INK_BLACK,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.titleL,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                padding: '6px 16px',
              }}
            >
              02
            </span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.display,
                  fontSize: TYPOGRAPHY.fontSize.headingM,
                  fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                  color: COLORS.INK_BLACK,
                }}
              >
                ADDITION & SCALING OPERATE COMPONENT-WISE.
              </span>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.body,
                  color: COLORS.STONE_GREY,
                }}
              >
                Addition demands identical dimensions; scalar scaling applies equally to every coordinate.
              </span>
            </div>
          </div>

          {/* Takeaway 03 */}
          <div
            style={{
              backgroundColor: COLORS.BONE_WHITE,
              border: `4px solid ${COLORS.SIGNAL_RED}`,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              boxShadow: `8px 8px 0px ${COLORS.SIGNAL_RED}`,
              opacity: card3,
              transform: `translateX(${(1 - card3) * -40}px)`,
            }}
          >
            <span
              style={{
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.titleL,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                padding: '6px 16px',
              }}
            >
              03
            </span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.display,
                  fontSize: TYPOGRAPHY.fontSize.headingM,
                  fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                  color: COLORS.INK_BLACK,
                }}
              >
                MATRIX MULTIPLICATION COMBINES ROWS AND COLUMNS.
              </span>
              <span
                style={{
                  fontFamily: TYPOGRAPHY.fontFamily.body,
                  fontSize: TYPOGRAPHY.fontSize.body,
                  color: COLORS.STONE_GREY,
                }}
              >
                Requires inner dimensions to match. It represents transformation composition, where order matters (AB ≠ BA).
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Credits & Final Statement Stage */
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            gap: 36,
            opacity: creditsEntrance,
            transform: `scale(${interpolate(creditsEntrance, [0, 1], [0.95, 1])})`,
          }}
        >
          {/* Massive Aphorism */}
          <div
            style={{
              backgroundColor: COLORS.INK_BLACK,
              color: COLORS.BONE_WHITE,
              padding: '36px 48px',
              border: `5px solid ${COLORS.SIGNAL_RED}`,
              boxShadow: `12px 12px 0px ${COLORS.SIGNAL_RED}`,
              maxWidth: 1080,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                color: COLORS.SIGNAL_RED,
                letterSpacing: TYPOGRAPHY.letterSpacing.widest,
                marginBottom: 12,
              }}
            >
              THE CORE ESSENCE
            </div>
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.display,
                fontSize: TYPOGRAPHY.fontSize.titleL,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                lineHeight: 1.2,
                letterSpacing: TYPOGRAPHY.letterSpacing.condensed,
              }}
            >
              MATRICES ARE MORE THAN ARRAYS OF NUMBERS.
              <br />
              <span style={{ color: COLORS.SIGNAL_RED }}>
                THEY ARE STRUCTURES THAT TRANSFORM MULTIDIMENSIONAL SPACE.
              </span>
            </div>
          </div>

          {/* Credits Grid */}
          <div
            style={{
              display: 'flex',
              gap: 48,
              borderTop: `2px solid ${COLORS.INK_BLACK}`,
              paddingTop: 20,
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              color: COLORS.STONE_GREY,
            }}
          >
            <div>
              <strong style={{ color: COLORS.INK_BLACK }}>ACADEMIC TOPIC:</strong> LINEAR ALGEBRA (M3)
            </div>
            <div>
              <strong style={{ color: COLORS.INK_BLACK }}>ENGINE:</strong> REMOTION / REACT / TYPESCRIPT
            </div>
            <div>
              <strong style={{ color: COLORS.INK_BLACK }}>IDENTITY:</strong> RADICAL RED × NEO-BRUTALISM
            </div>
            <div>
              <strong style={{ color: COLORS.INK_BLACK }}>RESOLUTION:</strong> 1920 × 1080 @ 30 FPS
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
