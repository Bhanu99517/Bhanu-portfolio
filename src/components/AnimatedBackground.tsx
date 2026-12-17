import { type ReactNode, useEffect, useRef } from 'react';

// Every canvas uses the same time and the same travelling pulse.
const CYCLE_MS = 9600;
const TURN = 2 * Math.PI;

function lightAt(u: number, phase: number) {
  const wave = Math.cos(2 * phase - TURN * u);
  const mix = Math.tanh(5 * (u - 0.5));
  const hue = 244 + 53 * mix + 21 * Math.sin(phase - TURN * u);
  return { hue, pulse: 0.5 + 0.5 * wave };
}

function color(hue: number, opacity: number, lightness = 60) {
  return `hsla(${Math.round(hue)}, 100%, ${lightness}%, ${opacity})`;
}

type Point = { x: number; y: number };
type Context = CanvasRenderingContext2D;

function glow(ctx: Context, x: number, y: number, r: number, hue: number, power: number) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, color(hue, power, 76));
  gradient.addColorStop(0.25, color(hue, power * 0.52));
  gradient.addColorStop(1, color(hue, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function dot(ctx: Context, p: Point, r: number, fill: string) {
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, TURN);
  ctx.fillStyle = fill;
  ctx.fill();
}

function link(ctx: Context, a: Point, b: Point, stroke: string) {
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

// Stable seeds make resizing and returning to the homepage predictable.
function backgroundSeeds(width: number, height: number) {
  let state = 2389;
  const random = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const count = Math.max(24, Math.min(144, Math.round(width * height / 14300)));
  return Array.from({ length: count }, () => ({
    x: random() * width, y: random() * height,
    size: 0.8 + random() * 1.9, angle: TURN * random(), speed: 12 + 30 * random(),
  }));
}

function drawBackground(
  ctx: Context, seeds: ReturnType<typeof backgroundSeeds>, width: number,
  progress: number, pointer?: Point,
) {
  const phase = progress * TURN;
  const stars = seeds.map(({ x, y, angle, speed, size }) => {
    x += speed * Math.cos(phase + angle);
    y += speed * Math.sin(phase - angle);
    if (pointer) {
      const dx = x - pointer.x, dy = y - pointer.y;
      const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 150);
      x += dx * pull;
      y += dy * pull;
    }
    const { hue, pulse } = lightAt(x / width, phase);
    return { x, y, size, hue, pulse };
  });
  ctx.lineWidth = 0.9;
  const reach = Math.min(155, 90 + width / 15);
  for (let i = 0; i < stars.length; i++) {
    const a = stars[i];
    for (let j = i + 1; j < stars.length; j++) {
      const b = stars[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= reach * reach) continue;
      const strength = (1 - Math.sqrt(d2) / reach) * (0.21 + 0.32 * a.pulse);
      link(ctx, a, b, color((a.hue + b.hue) / 2, strength));
    }
  }
  for (const a of stars) {
    glow(ctx, a.x, a.y, 6 * a.size, a.hue, 0.15 + 0.32 * a.pulse);
    dot(ctx, a, a.size * (0.7 + 0.4 * a.pulse), color(a.hue, 0.42 + 0.42 * a.pulse, 67));
  }
}

// The coordinates follow one side of the jacket in a 1000 by 900 view.
// Draw a second, independently moving constellation on the other side.
const jacket = [
  [52, 734], [95, 672], [145, 623], [209, 661], [268, 698], [149, 704],
  [98, 751], [185, 762], [240, 743], [313, 762], [380, 789], [442, 821],
  [36, 793], [124, 808], [203, 835], [262, 807], [324, 853], [399, 864],
  [82, 844], [175, 803], [320, 813], [479, 867], [267, 860], [179, 584],
];
const facets = [
  [0,1,6], [1,2,5], [2,3,5], [3,4,8], [3,5,8], [1,5,6], [5,6,7],
  [5,7,8], [4,8,9], [0,6,12], [6,12,13], [6,7,13], [7,13,19], [7,8,15],
  [7,15,19], [8,9,15], [12,13,18], [13,14,19], [14,15,19], [9,15,20],
  [9,10,20], [15,16,20], [10,17,20], [10,11,17], [11,17,21], [16,17,20],
  [14,15,22], [15,16,22], [2,3,23],
];

function drawJacket(ctx: Context, progress: number) {
  const phase = TURN * progress;
  ctx.save();
  const scale = ctx.canvas.width / 1000;
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = 'lighter';
  for (const side of [0, 1]) {
    const points = jacket.map(([u, v], i) => {
      const t = i * 4.39 + side * 7.9;
      const x = (side ? 1000 - u : u) + 12 * Math.cos(phase + t);
      const y = v + 13 * Math.sin(phase + t * 2) + 7 * Math.sin(phase * 2 - u / 56 + side);
      const { hue, pulse } = lightAt(x / 1000, phase);
      return { x, y, hue, pulse, shine: 0.5 + 0.5 * Math.sin(3 * phase + t) };
    });
    // Fade each glow to transparent before it reaches a canvas edge.
    const radius = (p: Point, r: number) => Math.min(r, p.x - 2, 998 - p.x, 898 - p.y);
    for (const i of [5, 13, 15, 20]) {
      const a = points[i];
      glow(ctx, a.x, a.y, radius(a, 118), a.hue, 0.075 + 0.2 * a.pulse);
    }
    ctx.lineWidth = 1.35;
    facets.forEach(([i, j, k], index) => {
      const a = points[i], b = points[j], c = points[k];
      const intensity = 0.25 + a.pulse * 0.75;
      const alpha = intensity * (0.04 + 0.32 * a.shine ** 3);
      const fill = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
      fill.addColorStop(0, color(a.hue, alpha));
      fill.addColorStop(1, color(c.hue, 0));
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = color(b.hue, 0.08 + 0.24 * intensity, 65);
      ctx.stroke();
      if (index % 4 === 1) {
        const f = (progress * 3 + index * 0.17 + side * 0.33) % 1;
        const p = { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
        link(ctx, a, p, color(a.hue, 0.55 * Math.sin(f * Math.PI), 80));
        dot(ctx, p, 2.1, color(a.hue, Math.sin(f * Math.PI), 90));
      }
    });
    for (const p of points) {
      const power = 0.25 + 0.45 * p.pulse + 0.3 * p.shine;
      const r = 1.25 + 3.2 * p.shine ** 2 * power;
      glow(ctx, p.x, p.y, radius(p, 6.5 * r), p.hue, power);
      dot(ctx, p, r, color(p.hue, 0.6 + 0.4 * power, 87));
    }
  }
  ctx.restore();
}

// One frame loop for both layers, even if the page is opened after another route.
type Paint = (progress: number) => void;
const active = new Set<Paint>();
let frameId = 0;

function tick(time: number) {
  const progress = (time % CYCLE_MS) / CYCLE_MS;
  active.forEach(paint => paint(progress));
  if (active.size) frameId = requestAnimationFrame(tick);
}

function watchCanvas(canvas: HTMLCanvasElement, resize: () => void, paint: Paint) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  const pause = () => {
    active.delete(paint);
    if (!active.size) cancelAnimationFrame(frameId);
  };
  const sync = () => {
    pause();
    if (!visible || document.hidden) return;
    if (motion.matches) return paint(0);
    if (!active.size) frameId = requestAnimationFrame(tick);
    active.add(paint);
  };
  const sizeObserver = new ResizeObserver(() => {
    resize();
    sync();
  });
  const inView = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resize();
  sync();
  sizeObserver.observe(canvas);
  inView.observe(canvas);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  return () => {
    pause();
    sizeObserver.disconnect();
    inView.disconnect();
    motion.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
  };
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let width = 0, height = 0;
    let seeds: ReturnType<typeof backgroundSeeds>;
    let pointer: Point | undefined;
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const density = Math.min(1.5, window.devicePixelRatio);
      canvas.width = Math.round(width * density);
      canvas.height = Math.round(height * density);
      ctx.setTransform(density, 0, 0, density, 0, 0);
      seeds = backgroundSeeds(width, height);
    };
    const stop = watchCanvas(canvas, resize, progress => {
      ctx.clearRect(0, 0, width, height);
      drawBackground(ctx, seeds, width, progress, pointer);
    });
    const track = (e: MouseEvent) => { pointer = { x: e.clientX, y: e.clientY }; };
    const reset = () => { pointer = undefined; };
    window.addEventListener('mousemove', track);
    document.addEventListener('mouseleave', reset);
    return () => {
      stop();
      window.removeEventListener('mousemove', track);
      document.removeEventListener('mouseleave', reset);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ background: [
        'radial-gradient(ellipse 43% 53% at 0% 0%, #00ffef26, transparent)',
        'radial-gradient(ellipse 40% 62% at 100% 50%, #f713ea2d, transparent)',
        'radial-gradient(ellipse 40% 42% at 54% 110%, #ffc52220, transparent)',
        '#0d0e16',
      ].join(', ') }}
    />
  );
}

type PortraitProps = {
  children: ReactNode;
  drawOrbit: (ctx: Context, progress: number, front: boolean) => void;
};

export function PortraitLayers({ children, drawOrbit }: PortraitProps) {
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const behind = back.current?.getContext('2d');
    const ahead = front.current?.getContext('2d');
    if (!behind || !ahead) return;
    const resize = () => {
      const pixels = Math.min(1254, Math.ceil(ahead.canvas.clientWidth * window.devicePixelRatio));
      for (const { canvas } of [behind, ahead]) {
        canvas.width = pixels;
        canvas.height = Math.round(pixels * 0.9);
      }
    };
    return watchCanvas(ahead.canvas, resize, progress => {
      for (const ctx of [behind, ahead]) ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      drawOrbit(behind, progress, false);
      drawJacket(ahead, progress);
      drawOrbit(ahead, progress, true);
    });
  }, [drawOrbit]);

  const layer = 'pointer-events-none absolute inset-0 h-full w-full';
  return (
    <div className="relative isolate mx-auto w-full max-w-[27rem] lg:order-last lg:max-w-none">
      <canvas ref={back} className={layer} aria-hidden="true" />
      {children}
      <canvas ref={front} className={layer} aria-hidden="true" />
    </div>
  );
}
