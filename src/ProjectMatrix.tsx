import React from 'react';
import { Series, Audio, staticFile } from 'remotion';
import { Scene01_Hook } from './scenes/Scene01_Hook';
import { Scene02_MatrixIntroduction } from './scenes/Scene02_MatrixIntroduction';
import { Scene03_BasicOperations } from './scenes/Scene03_BasicOperations';
import { Scene04_MatrixMultiplication } from './scenes/Scene04_MatrixMultiplication';
import { Scene05_Interpretation } from './scenes/Scene05_Interpretation';
import { Scene06_Conclusion } from './scenes/Scene06_Conclusion';

export const ProjectMatrix: React.FC = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#F4F0E8',
      }}
    >
      {/* Background Ambient Grid Soundtrack */}
      <Audio
        loop
        src={staticFile('music/ambient_grid.mp3')}
        volume={0.1}
      />

      <Series>
        {/* SCENE 01: THE HOOK (30s = 900 frames) */}
        <Series.Sequence durationInFrames={900}>
          <Scene01_Hook />
        </Series.Sequence>

        {/* SCENE 02: MEET THE MATRIX (40s = 1200 frames) */}
        <Series.Sequence durationInFrames={1200}>
          <Scene02_MatrixIntroduction />
        </Series.Sequence>

        {/* SCENE 03: ADDITION & SCALAR MULTIPLICATION (60s = 1800 frames) */}
        <Series.Sequence durationInFrames={1800}>
          <Scene03_BasicOperations />
        </Series.Sequence>

        {/* SCENE 04: MATRIX MULTIPLICATION — THE MAIN EVENT (105s = 3150 frames) */}
        <Series.Sequence durationInFrames={3150}>
          <Scene04_MatrixMultiplication />
        </Series.Sequence>

        {/* SCENE 05: INTERPRETATION & NON-COMMUTATIVITY (40s = 1200 frames) */}
        <Series.Sequence durationInFrames={1200}>
          <Scene05_Interpretation />
        </Series.Sequence>

        {/* SCENE 06: THE FINAL TAKEAWAY (25s = 750 frames) */}
        <Series.Sequence durationInFrames={750}>
          <Scene06_Conclusion />
        </Series.Sequence>
      </Series>
    </div>
  );
};
