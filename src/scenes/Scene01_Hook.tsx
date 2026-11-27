import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig, Sequence, Audio, staticFile } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { MatrixBracket } from '../components/MatrixBracket';
import { CinematicWipe } from '../components/CinematicWipe';
import { LivingGeometry } from '../components/background/LivingGeometry';

export const Scene01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3-SECOND HOOK (Lemo-Opuscar): Immediate kinetic impact
  // Beat 1: Oversized numbers entering grid (frames 0 - 450)
  // Beat 2: Clamping into matrix + Title reveal (frames 450 - 660)
  // Beat 3: Question & Thesis (frames 660 - 1055)
  // Beat 4: Razor-sharp exit wipe (frames 1055 - 1080)

  // Floating numbers animating into matrix positions (synchronized with vocal enumeration)
  const num1Pos = spring({ frame: frame - 100, fps, config: DESIGN_TOKENS.springs.punchy });
  const num2Pos = spring({ frame: frame - 160, fps, config: DESIGN_TOKENS.springs.punchy });
  const num3Pos = spring({ frame: frame - 240, fps, config: DESIGN_TOKENS.springs.punchy });
  const num4Pos = spring({ frame: frame - 320, fps, config: DESIGN_TOKENS.springs.punchy });

  // Brackets clamp at frame 450 ("Bring them together in a grid of rows and columns...")
  const bracketSpring = spring({ frame: frame - 450, fps, config: DESIGN_TOKENS.springs.snappy });

  // Title typography reveal at frame 500 ("...and suddenly you have a matrix")
  const titleOpacity = interpolate(frame, [500, 540], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [500, 540], [30, 0], { extrapolateRight: 'clamp' });

  // Question reveal at frame 660 ("Welcome to Project Matrix...")
  const questionOpacity = interpolate(frame, [660, 700], [0, 1], { extrapolateRight: 'clamp' });
  const questionScale = spring({ frame: frame - 660, fps, config: DESIGN_TOKENS.springs.snappy });

  // Exit wipe transition at frame 1055-1080 (Dual-blade transition)
  const exitWipe = interpolate(frame, [1055, 1080], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: GRID.canvasWidth,
        height: GRID.canvasHeight,
        backgroundColor: COLORS.BONE_WHITE,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: `${GRID.marginY}px ${GRID.marginX}px`,
        boxSizing: 'border-box',
      }}
    >
      {/* Audio Foley Cues */}
      <Sequence from={0} durationInFrames={30}>
        <Audio src={staticFile('audio/whoosh.mp3')} volume={0.6} />
      </Sequence>
      <Sequence from={450} durationInFrames={30}>
        <Audio src={staticFile('audio/snap.mp3')} volume={0.8} />
      </Sequence>
      <Sequence from={500} durationInFrames={30}>
        <Audio src={staticFile('audio/stamp.mp3')} volume={0.7} />
      </Sequence>
      <Sequence from={660} durationInFrames={30}>
        <Audio src={staticFile('audio/snap.mp3')} volume={0.6} />
      </Sequence>

      {/* Exit Wipe */}
      <CinematicWipe progress={exitWipe} type="dual-blade" />

      {/* Living Geometry Background Motion System */}
      <LivingGeometry sceneId="scene01" />

      {/* Registration Marks (Vox / Neo-Brutalism) */}
      <div style={{ position: 'absolute', top: 20, left: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', top: 20, right: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', bottom: 20, left: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>
      <div style={{ position: 'absolute', bottom: 20, right: 24, fontFamily: TYPOGRAPHY.fontFamily.mono, fontSize: 16, color: COLORS.STONE_GREY }}>+</div>

      {/* Top Editorial Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `4px solid ${COLORS.INK_BLACK}`,
          paddingBottom: 16,
          zIndex: 2,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              backgroundColor: COLORS.SIGNAL_RED,
              color: COLORS.BONE_WHITE,
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              padding: '4px 10px',
            }}
          >
            PROLOGUE
          </span>
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              letterSpacing: TYPOGRAPHY.letterSpacing.widest,
              color: COLORS.INK_BLACK,
            }}
          >
            M3 // LINEAR ALGEBRA & CALCULUS
          </span>
        </div>

        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            color: COLORS.STONE_GREY,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
          }}
        >
          [ 01 // 06 ]
        </span>
      </div>

      {/* Hero Visual Area: Matrix Formation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          zIndex: 2,
        }}
      >
        {/* Left Side: Massive Title Block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: 820,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              backgroundColor: COLORS.INK_BLACK,
              color: COLORS.BONE_WHITE,
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              letterSpacing: TYPOGRAPHY.letterSpacing.widest,
              padding: '6px 14px',
              width: 'fit-content',
              marginBottom: 16,
            }}
          >
            THE ART OF MATHEMATICAL STRUCTURE
          </div>

          <h1
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.display,
              fontSize: 120,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              letterSpacing: TYPOGRAPHY.letterSpacing.tight,
              color: COLORS.INK_BLACK,
              margin: 0,
              lineHeight: 0.9,
            }}
          >
            MATRIX<span style={{ color: COLORS.SIGNAL_RED }}>.</span>
          </h1>

          <div
            style={{
              width: 140,
              height: 8,
              backgroundColor: COLORS.SIGNAL_RED,
              margin: '20px 0 24px 0',
            }}
          />

          {/* Central Provocative Question */}
          <div
            style={{
              opacity: questionOpacity,
              transform: `scale(${interpolate(questionScale, [0, 1], [0.92, 1])})`,
              backgroundColor: COLORS.BONE_WHITE,
              border: `4px solid ${COLORS.INK_BLACK}`,
              padding: '18px 24px',
              boxShadow: `8px 8px 0px ${COLORS.SIGNAL_RED}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                color: COLORS.SIGNAL_RED,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                letterSpacing: TYPOGRAPHY.letterSpacing.wide,
              }}
            >
              CENTRAL HYPOTHESIS
            </span>
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.display,
                color: COLORS.INK_BLACK,
                fontSize: TYPOGRAPHY.fontSize.headingM,
                fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                lineHeight: 1.2,
              }}
            >
              HOW DOES MATHEMATICS ORGANIZE MULTIDIMENSIONAL SPACE?
            </div>
          </div>
        </div>

        {/* Right Side: Assembling 2x2 Canonical Matrix A */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            padding: '48px 56px',
            backgroundColor: COLORS.BONE_WHITE,
            border: `5px solid ${COLORS.INK_BLACK}`,
            boxShadow: `12px 12px 0px ${COLORS.INK_BLACK}`,
            transform: `scale(${interpolate(bracketSpring, [0, 1], [0.85, 1])})`,
          }}
        >
          {/* Left Bracket */}
          <div style={{ opacity: bracketSpring, transform: `translateX(${(1 - bracketSpring) * -30}px)` }}>
            <MatrixBracket side="left" height={240} thickness={6} serifLength={28} />
          </div>

          {/* 2x2 Grid of Floating Numbers */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '110px 110px',
              gridGap: 24,
            }}
          >
            {/* Entry (1, 1): 1 */}
            <div
              style={{
                width: 110,
                height: 110,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: COLORS.INK_BLACK,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 64,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                transform: `translateY(${(1 - num1Pos) * -120}px) rotate(${(1 - num1Pos) * -15}deg)`,
                opacity: num1Pos,
              }}
            >
              1
            </div>

            {/* Entry (1, 2): 2 */}
            <div
              style={{
                width: 110,
                height: 110,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 64,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                transform: `translateY(${(1 - num2Pos) * -140}px) rotate(${(1 - num2Pos) * 12}deg)`,
                opacity: num2Pos,
              }}
            >
              2
            </div>

            {/* Entry (2, 1): 3 */}
            <div
              style={{
                width: 110,
                height: 110,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: COLORS.SIGNAL_RED,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 64,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                transform: `translateY(${(1 - num3Pos) * 120}px) rotate(${(1 - num3Pos) * 10}deg)`,
                opacity: num3Pos,
              }}
            >
              3
            </div>

            {/* Entry (2, 2): 4 */}
            <div
              style={{
                width: 110,
                height: 110,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: COLORS.INK_BLACK,
                color: COLORS.BONE_WHITE,
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: 64,
                fontWeight: TYPOGRAPHY.fontWeight.black,
                transform: `translateY(${(1 - num4Pos) * 140}px) rotate(${(1 - num4Pos) * -8}deg)`,
                opacity: num4Pos,
              }}
            >
              4
            </div>
          </div>

          {/* Right Bracket */}
          <div style={{ opacity: bracketSpring, transform: `translateX(${(1 - bracketSpring) * 30}px)` }}>
            <MatrixBracket side="right" height={240} thickness={6} serifLength={28} />
          </div>
        </div>
      </div>

      {/* Bottom Ticker Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: `2px solid ${COLORS.STONE_GREY}`,
          paddingTop: 16,
          fontFamily: TYPOGRAPHY.fontFamily.mono,
          fontSize: TYPOGRAPHY.fontSize.micro,
          color: COLORS.STONE_GREY,
          zIndex: 2,
        }}
      >
        <span>STRUCTURE // NOTATION // OPERATIONS // TRANSFORMATION</span>
        <span>A MATHEMATICAL EXPLAINER FILM</span>
      </div>
    </div>
  );
};
