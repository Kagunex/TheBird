export type AudioAsset = {
  id: string;
  path: string;
  start: number;
  duration: number;
  gain: number;
  kind: 'narration' | 'music' | 'sfx';
};

// Start/duration are in source-timeline frames; AudioBed scales them to the 88.47-second output.
// Narration is supplied in dubbing/; score and SFX are original WAVs.
export const AUDIO_ASSETS: AudioAsset[] = [
  { id: 'narration-master', path: 'audio/narration/narration-master.mp3', start: 0, duration: 6750, gain: 1, kind: 'narration' },
  { id: 'ambient-score', path: 'audio/music/original-ambient-score.wav', start: 0, duration: 6750, gain: 0.22, kind: 'music' },
  { id: 'space-rumble', path: 'audio/sfx/space-rumble.wav', start: 0, duration: 720, gain: 0.24, kind: 'sfx' },
  { id: 'stellar-ignition', path: 'audio/sfx/stellar-ignition.wav', start: 1200, duration: 420, gain: 0.34, kind: 'sfx' },
  { id: 'solar-flare', path: 'audio/sfx/solar-flare.wav', start: 1680, duration: 240, gain: 0.24, kind: 'sfx' },
  { id: 'impact-design', path: 'audio/sfx/cosmic-impact.wav', start: 3300, duration: 240, gain: 0.4, kind: 'sfx' },
  { id: 'impact-rumble', path: 'audio/sfx/space-rumble.wav', start: 3420, duration: 720, gain: 0.16, kind: 'sfx' },
  { id: 'transition-cloud', path: 'audio/sfx/cosmic-whoosh.wav', start: 450, duration: 150, gain: 0.12, kind: 'sfx' },
  { id: 'transition-sun', path: 'audio/sfx/cosmic-whoosh.wav', start: 1200, duration: 150, gain: 0.12, kind: 'sfx' },
  { id: 'transition-dust', path: 'audio/sfx/cosmic-whoosh.wav', start: 2100, duration: 150, gain: 0.12, kind: 'sfx' },
  { id: 'transition-collision', path: 'audio/sfx/cosmic-whoosh.wav', start: 3300, duration: 150, gain: 0.1, kind: 'sfx' },
  { id: 'transition-earth', path: 'audio/sfx/cosmic-whoosh.wav', start: 4350, duration: 150, gain: 0.1, kind: 'sfx' },
  { id: 'transition-home', path: 'audio/sfx/cosmic-whoosh.wav', start: 5400, duration: 150, gain: 0.1, kind: 'sfx' },
  { id: 'transition-ending', path: 'audio/sfx/cosmic-whoosh.wav', start: 6150, duration: 150, gain: 0.12, kind: 'sfx' },
  { id: 'ending-rise', path: 'audio/music/orchestral-ending.wav', start: 6150, duration: 600, gain: 0.26, kind: 'music' },
];
