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
      {/* Enhanced Master Vocal Track (Creator Voiceover - Studio Balanced at -16 LUFS) */}
      <Audio
        src={staticFile('audio/voiceover.wav')}
        volume={1.0}
      />

      {/* Background Ambient Grid Soundtrack (Ducked to -28 dB / 4% volume for vocal clarity) */}
      <Audio
        loop
        src={staticFile('music/ambient_grid.mp3')}
        volume={0.04}
      />

      <Series>
        {/* SCENE 01: THE HOOK (36.0s = 1080 frames) */}
        <Series.Sequence durationInFrames={1080}>
          <Scene01_Hook />
        </Series.Sequence>

        {/* SCENE 02: MEET THE MATRIX (54.0s = 1620 frames) */}
        <Series.Sequence durationInFrames={1620}>
          <Scene02_MatrixIntroduction />
        </Series.Sequence>

        {/* SCENE 03: ADDITION & SCALAR MULTIPLICATION (67.5s = 2025 frames) */}
        <Series.Sequence durationInFrames={2025}>
          <Scene03_BasicOperations />
        </Series.Sequence>

        {/* SCENE 04: MATRIX MULTIPLICATION — THE MAIN EVENT (113.5s = 3405 frames) */}
        <Series.Sequence durationInFrames={3405}>
          <Scene04_MatrixMultiplication />
        </Series.Sequence>

        {/* SCENE 05: INTERPRETATION & NON-COMMUTATIVITY (49.5s = 1485 frames) */}
        <Series.Sequence durationInFrames={1485}>
          <Scene05_Interpretation />
        </Series.Sequence>

        {/* SCENE 06: THE FINAL TAKEAWAY (34.5s = 1035 frames) */}
        <Series.Sequence durationInFrames={1035}>
          <Scene06_Conclusion />
        </Series.Sequence>
      </Series>
    </div>
  );
};
