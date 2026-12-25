// Slow particle stream drawn on one canvas. It runs outside React, so no frame causes a re-render.

const FRAME_MS = 1000 / 30; // the drift is slow, so 30 fps is enough
const SPRITE_SIZE = 64;

interface Particle {
  progress: number; // 0..1 along the stream, top right to bottom
  offset: number; // distance from the centre line, in stream widths
  speed: number; // progress per second
  size: number;
  alpha: number;
  phase: number;
}

function createParticle(): Particle {
  // The sum of two randoms clusters particles around the centre line.
  const offset = Math.random() + Math.random() - 1;
  const large = Math.random() < 0.08;
  return {
    progress: Math.random(),
    offset,
    speed: 0.006 + Math.random() * 0.012,
    size: large ? 22 + Math.random() * 30 : 3 + Math.random() * 7,
    alpha: large ? 0.12 + Math.random() * 0.12 : 0.35 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
  };
}

// One pre-rendered soft dot, scaled per particle. Far cheaper than shadows or filters.
function createSprite(color: string): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = SPRITE_SIZE;
  const context = sprite.getContext('2d');
  if (!context) return sprite;

  const half = SPRITE_SIZE / 2;
  const gradient = context.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, '#000');
  gradient.addColorStop(0.35, 'rgb(0 0 0 / 0.7)');
  gradient.addColorStop(1, 'rgb(0 0 0 / 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  // Tint the alpha mask, so any CSS colour format works.
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = color;
  context.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

export function startParticleField(canvas: HTMLCanvasElement): () => void {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const color = getComputedStyle(canvas).getPropertyValue('--particle').trim();
  const sprite = createSprite(color);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const particles = Array.from({ length: innerWidth < 640 ? 70 : 160 }, createParticle);

  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let seconds = 0;

  const draw = () => {
    context.clearRect(0, 0, width, height);
    const spread = Math.max(width * 0.17, 110);

    for (const particle of particles) {
      const progress = (particle.progress + seconds * particle.speed) % 1;
      // The stream bends as it falls, matching the glow behind it.
      const centre = width * (0.86 - 0.34 * progress - 0.08 * Math.sin(progress * Math.PI));
      const x = centre + particle.offset * spread + Math.sin(seconds * 0.35 + particle.phase) * 14;
      const y = progress * (height + 80) - 40 + Math.cos(seconds * 0.25 + particle.phase) * 10;
      // Fade in and out at both ends so wrapping around is never visible.
      context.globalAlpha = particle.alpha * Math.min(1, Math.sin(progress * Math.PI) * 2);
      context.drawImage(sprite, x - particle.size / 2, y - particle.size / 2, particle.size, particle.size);
    }
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const elapsed = now - last;
    if (elapsed < FRAME_MS - 2) return;
    last = now;
    // Capped so returning to a background tab does not make particles jump.
    seconds += Math.min(elapsed, 100) / 1000;
    draw();
  };

  // Kept at CSS pixel size: soft dots gain nothing from a high density canvas.
  const resize = () => {
    width = canvas.width = canvas.clientWidth;
    height = canvas.height = canvas.clientHeight;
    draw();
  };

  const syncMotion = () => {
    cancelAnimationFrame(frame);
    if (!reducedMotion.matches) frame = requestAnimationFrame(tick);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  reducedMotion.addEventListener('change', syncMotion);
  resize();
  syncMotion();

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    reducedMotion.removeEventListener('change', syncMotion);
  };
}
