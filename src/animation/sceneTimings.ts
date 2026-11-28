export type SceneTiming = {id: string; label: string; start: number; end: number};

// Source timeline: eight continuous chapters in 30 fps frames, authored over 3:45.
// BirthOfPlanet maps the 88.47-second output timeline onto these source frames.
export const SCENES: SceneTiming[] = [
  {id: 'opening', label: 'SEBELUM DUNIA', start: 0, end: 450},
  {id: 'cloud', label: 'AWAN KOSMIK', start: 450, end: 1200},
  {id: 'sun', label: 'KELAHIRAN MATAHARI', start: 1200, end: 2100},
  {id: 'dust', label: 'DUNIA DARI DEBU', start: 2100, end: 3300},
  {id: 'collision', label: 'TUMBUKAN KOSMIK', start: 3300, end: 4350},
  {id: 'earth', label: 'BUMI MUDA', start: 4350, end: 5400},
  {id: 'home', label: 'RUMAH KITA', start: 5400, end: 6150},
  {id: 'ending', label: 'ASAL-USUL KITA', start: 6150, end: 6750},
];

export const sec = (seconds: number) => Math.round(seconds * 30);
export const localFrame = (frame: number, start: number) => Math.max(0, frame - start);
export const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
export const fadeInOut = (frame: number, duration: number, fade = 30) =>
  Math.min(smooth(frame / fade), smooth((duration - frame) / fade));
