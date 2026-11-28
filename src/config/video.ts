export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
  // Match the supplied 88.45-second narration (rounded to the nearest 30 fps frame).
  durationInFrames: 2654,
  title: 'THE BIRTH OF A PLANET',
  subtitle: 'The Story of Our Cosmic Origins',
} as const;

export const COLORS = {
  ink: '#03060d',
  gold: '#f5b96c',
  cyan: '#9acbd7',
  ember: '#ff6b36',
  muted: '#a9b6c4',
} as const;
