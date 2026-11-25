export interface SceneAudioTiming {
  sceneId: string;
  startFrame: number;
  durationInFrames: number;
  audioTrack?: string;
  cues: Array<{
    frame: number;
    description: string;
    soundEffect?: string;
  }>;
}

export const AUDIO_CONFIG = {
  music: {
    enabled: true,
    volume: 0.15,
    track: 'music/ambient_grid.mp3',
  },
  soundEffects: {
    snap: 'audio/snap.mp3',
    whoosh: 'audio/whoosh.mp3',
    stamp: 'audio/stamp.mp3',
  },
  scenes: [
    {
      sceneId: 'Scene01_Hook',
      startFrame: 0,
      durationInFrames: 900,
      cues: [
        { frame: 30, description: 'Numbers appear on grid', soundEffect: 'snap' },
        { frame: 240, description: 'Brackets clamp title matrix', soundEffect: 'stamp' },
      ],
    },
    {
      sceneId: 'Scene02_MatrixIntroduction',
      startFrame: 900,
      durationInFrames: 1200,
      cues: [
        { frame: 60, description: 'Row highlighting banner sweep', soundEffect: 'whoosh' },
        { frame: 360, description: 'Column border activation', soundEffect: 'whoosh' },
      ],
    },
    {
      sceneId: 'Scene03_BasicOperations',
      startFrame: 2100,
      durationInFrames: 1800,
      cues: [
        { frame: 60, description: 'Addition dimension lock', soundEffect: 'snap' },
        { frame: 1050, description: 'Scalar multiplication sweep', soundEffect: 'whoosh' },
      ],
    },
    {
      sceneId: 'Scene04_MatrixMultiplication',
      startFrame: 3900,
      durationInFrames: 3150,
      cues: [
        { frame: 60, description: 'Inner dimension connection sound', soundEffect: 'snap' },
        { frame: 600, description: 'Cell c11 calculation dot product', soundEffect: 'snap' },
        { frame: 1200, description: 'Cell c12 calculation dot product', soundEffect: 'snap' },
        { frame: 1800, description: 'Cell c21 calculation dot product', soundEffect: 'snap' },
        { frame: 2400, description: 'Cell c22 calculation dot product', soundEffect: 'snap' },
      ],
    },
    {
      sceneId: 'Scene05_Interpretation',
      startFrame: 7050,
      durationInFrames: 1200,
      cues: [
        { frame: 60, description: 'Operation comparison grid snaps', soundEffect: 'snap' },
        { frame: 600, description: 'Non-commutativity stamp: AB != BA', soundEffect: 'stamp' },
      ],
    },
    {
      sceneId: 'Scene06_Conclusion',
      startFrame: 8250,
      durationInFrames: 750,
      cues: [
        { frame: 60, description: 'Takeaway cards sequence in', soundEffect: 'snap' },
        { frame: 600, description: 'Final title statement & credits', soundEffect: 'stamp' },
      ],
    },
  ] as SceneAudioTiming[],
};
