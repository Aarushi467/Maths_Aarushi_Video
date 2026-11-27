import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { GRID } from '../styles/grid';
import { DESIGN_TOKENS } from '../styles/designTokens';
import { MatrixBracket } from '../components/MatrixBracket';
import { CinematicWipe } from '../components/CinematicWipe';

export const Scene01_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1: Oversized numbers entering grid (frames 0 - 240)
  // Beat 2: Clamping into matrix + Title reveal (frames 240 - 540)
  // Beat 3: Question & Thesis (frames 540 - 900)

  // Floating numbers animating into matrix positions
  const num1Pos = spring({ frame: frame - 20, fps, config: DESIGN_TOKENS.springs.punchy });
  const num2Pos = spring({ frame: frame - 40, fps, config: DESIGN_TOKENS.springs.punchy });
  const num3Pos = spring({ frame: frame - 60, fps, config: DESIGN_TOKENS.springs.punchy });
  const num4Pos = spring({ frame: frame - 80, fps, config: DESIGN_TOKENS.springs.punchy });

  // Brackets clamp at frame 220
  const bracketSpring = spring({ frame: frame - 220, fps, config: DESIGN_TOKENS.springs.snappy });

  // Title typography reveal at frame 280
  const titleOpacity = interpolate(frame, [270, 310], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [270, 310], [40, 0], { extrapolateRight: 'clamp' });

  // Question reveal at frame 500
  const questionOpacity = interpolate(frame, [500, 540], [0, 1], { extrapolateRight: 'clamp' });

  // Exit wipe transition at frame 875-900
  const exitWipe = interpolate(frame, [875, 900], [0, 1], {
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
      <CinematicWipe progress={exitWipe} />
      {/* 12-Column Swiss Grid Background */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `linear-gradient(to right, rgba(165, 164, 156, 0.15) 1px, transparent 1px)`,
          backgroundSize: '144px 100%',
          pointerEvents: 'none',
        }}
      />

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
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              color: COLORS.SIGNAL_RED,
              letterSpacing: TYPOGRAPHY.letterSpacing.widest,
              marginBottom: 12,
              textTransform: 'uppercase',
            }}
          >
            A FILM ON THE FOUNDATIONS OF LINEAR ALGEBRA
          </div>

          <h1
            style={{
              margin: '0 0 16px 0',
              fontFamily: TYPOGRAPHY.fontFamily.display,
              fontSize: TYPOGRAPHY.fontSize.hero,
              fontWeight: TYPOGRAPHY.fontWeight.black,
              color: COLORS.INK_BLACK,
              lineHeight: 0.9,
              letterSpacing: TYPOGRAPHY.letterSpacing.tight,
            }}
          >
            MATRIX.
          </h1>

          <div
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.display,
              fontSize: TYPOGRAPHY.fontSize.headingM,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              color: COLORS.SIGNAL_RED,
              letterSpacing: TYPOGRAPHY.letterSpacing.condensed,
              marginBottom: 32,
            }}
          >
            THE ART OF MATHEMATICAL STRUCTURE
          </div>

          {/* Guiding Question Callout */}
          <div
            style={{
              opacity: questionOpacity,
              backgroundColor: COLORS.INK_BLACK,
              color: COLORS.BONE_WHITE,
              padding: '24px 32px',
              borderLeft: `8px solid ${COLORS.SIGNAL_RED}`,
              boxShadow: `8px 8px 0px ${COLORS.STONE_GREY}`,
            }}
          >
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.mono,
                fontSize: TYPOGRAPHY.fontSize.micro,
                color: COLORS.STONE_GREY,
                fontWeight: TYPOGRAPHY.fontWeight.bold,
                marginBottom: 8,
              }}
            >
              CENTRAL INVESTIGATION
            </div>
            <div
              style={{
                fontFamily: TYPOGRAPHY.fontFamily.display,
                fontSize: TYPOGRAPHY.fontSize.headingM,
                fontWeight: TYPOGRAPHY.fontWeight.extraBold,
                lineHeight: 1.2,
              }}
            >
              WHAT HAPPENS WHEN NUMBERS START WORKING TOGETHER?
            </div>
          </div>
        </div>

        {/* Right Side: Assembling 2x2 Matrix */}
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
