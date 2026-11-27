import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { Matrix } from '../components/Matrix';
import { MATRIX_A } from '../mathematics/matrices';
import { BackgroundTexture } from '../components/background/BackgroundTexture';
import { ArchitecturalGrid } from '../components/background/ArchitecturalGrid';
import { FloatingShapes } from '../components/background/FloatingShapes';
import { Selective3DEnvironment } from '../components/background/Selective3DEnvironment';
import { LivingGeometry } from '../components/background/LivingGeometry';

interface ExperimentLivingGeometryProps {
  mode?: 'experiment-a' | 'experiment-b' | 'experiment-c' | 'composite';
}

export const ExperimentLivingGeometry: React.FC<ExperimentLivingGeometryProps> = ({
  mode = 'composite',
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: COLORS.BONE_WHITE,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Mode Selection */}
      {mode === 'experiment-a' && (
        <FloatingShapes opacity={0.12} speed={1.0} showAccentRed />
      )}

      {mode === 'experiment-b' && (
        <>
          <BackgroundTexture opacity={0.04} />
          <ArchitecturalGrid opacity={0.1} speed={1.0} />
        </>
      )}

      {mode === 'experiment-c' && (
        <Selective3DEnvironment opacity={0.15} speed={1.2} centerX={960} centerY={380} size={140} />
      )}

      {mode === 'composite' && (
        <LivingGeometry sceneId="scene01" />
      )}

      {/* Foreground Canonical Matrix A Content */}
      <div
        style={{
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          backgroundColor: COLORS.BONE_WHITE,
          border: `5px solid ${COLORS.INK_BLACK}`,
          padding: '48px 64px',
          boxShadow: `12px 12px 0px ${COLORS.INK_BLACK}`,
        }}
      >
        <div
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            letterSpacing: TYPOGRAPHY.letterSpacing.widest,
            color: COLORS.SIGNAL_RED,
          }}
        >
          LIVING GEOMETRY EXPERIMENT // {mode.toUpperCase()}
        </div>

        <Matrix data={MATRIX_A} name="A" entryWidth={104} entryHeight={104} />

        <div
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.body,
            fontSize: TYPOGRAPHY.fontSize.body,
            color: COLORS.INK_BLACK,
          }}
        >
          Evaluating background motion subtlety & mathematical legibility
        </div>
      </div>
    </div>
  );
};
