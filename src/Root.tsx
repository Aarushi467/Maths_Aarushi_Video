import React from 'react';
import { Composition } from 'remotion';
import { Scene04_MatrixMultiplication } from './scenes/Scene04_MatrixMultiplication';
import { ProjectMatrix } from './ProjectMatrix';
import { ExperimentLivingGeometry } from './experiments/ExperimentLivingGeometry';

export const Root: React.FC = () => {
  return (
    <>
      {/* Complete Master Film: Project Matrix (10650 frames = 355.0s = 5m 55s @ 30fps) */}
      <Composition
        id="ProjectMatrix"
        component={ProjectMatrix}
        durationInFrames={10650}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Visual Prototype: Scene 04 Matrix Multiplication (3150 frames = 105s @ 30fps) */}
      <Composition
        id="Scene04Prototype"
        component={Scene04_MatrixMultiplication}
        durationInFrames={3150}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Living Geometry Visual Experiments */}
      <Composition
        id="ExperimentA"
        component={() => <ExperimentLivingGeometry mode="experiment-a" />}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ExperimentB"
        component={() => <ExperimentLivingGeometry mode="experiment-b" />}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ExperimentC"
        component={() => <ExperimentLivingGeometry mode="experiment-c" />}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ExperimentComposite"
        component={() => <ExperimentLivingGeometry mode="composite" />}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
