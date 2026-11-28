export const hash01 = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
};
export const seededSphere = (i: number, count: number, radius: number) => {
  const y = 1 - (i / Math.max(1, count - 1)) * 2;
  const r = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (3 - Math.sqrt(5)) * i;
  const jitter = 0.82 + hash01(i + 4) * 0.36;
  return [Math.cos(theta) * r * radius * jitter, y * radius * jitter, Math.sin(theta) * r * radius * jitter] as const;
};
export const diskParticle = (i: number, frame: number, count: number, inner: number, outer: number, speed: number) => {
  const u = hash01(i + 12);
  const radius = inner + Math.sqrt(u) * (outer - inner);
  const angle = hash01(i + 812) * Math.PI * 2 + frame * speed * (0.2 + 0.8 * inner / radius) / 30;
  const y = (hash01(i + 23) - 0.5) * (0.16 + radius * 0.025);
  return [Math.cos(angle) * radius, y, Math.sin(angle) * radius] as const;
};
