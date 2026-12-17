import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import portrait from '@/assets/bhanu-portrait.webp';
import PageWrapper from '@/components/PageWrapper';
import { Button } from '@/components/ui/button';

const skills = ['React', 'TypeScript', 'JavaScript', 'Firebase', 'Vite', 'HTML', 'CSS'];

const socialLinks = [
  { icon: Github, href: 'https://github.com/Bhanu99517', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/bhanu99517', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://x.com/bhanu99517', label: 'X (Twitter)' },
];

// Optional. Add src/assets/bhanu-cv.pdf to offer a direct download after building.
const [cvUrl] = Object.values(
  import.meta.glob<string>('../assets/bhanu-cv.pdf', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);

const Home = () => {
  const reduceMotion = useReducedMotion();

  return (
    <PageWrapper className="!min-h-0 !pt-16">
      <div className="container mx-auto grid max-w-2xl items-center gap-4 px-4 pb-9 pt-2 sm:gap-6 sm:px-6 lg:min-h-[calc(100svh-8.5rem)] lg:max-w-[1400px] lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-12">
        <NeonPortrait />

        <motion.div
          className="min-w-0 space-y-4 text-left sm:space-y-5 lg:space-y-7"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs text-primary sm:px-4 sm:py-2 sm:text-sm">
            <Sparkles className="h-4 w-4 motion-safe:animate-pulse" aria-hidden="true" />
            Welcome to my portfolio
          </div>

          <div className="space-y-3 lg:space-y-4">
            <h1 className="text-[clamp(1.4rem,7.6vw,3.25rem)] font-bold leading-[1.15] tracking-tight lg:text-[clamp(3.25rem,5.1vw,4.5rem)]">
              Hi, I'm{' '}
              <span
                className="gradient-text pr-[0.08em] text-[1.22em] font-semibold tracking-normal"
                style={{ fontFamily: '"Dancing Script", "Caveat", cursive' }}
              >
                Bhanu Prakash
              </span>
            </h1>

            <p className="flex items-center gap-1.5 font-code text-[clamp(0.875rem,4vw,1.125rem)] text-foreground/75 lg:text-2xl">
              <span className="text-primary" aria-hidden="true">&lt;</span>
              Full Stack Developer
              <span className="text-primary" aria-hidden="true">/&gt;</span>
            </p>

            <p className="max-w-lg text-sm leading-relaxed text-foreground/75 sm:text-base sm:leading-relaxed lg:text-lg lg:leading-relaxed">
              Passionate about creating elegant solutions to complex problems. I build
              beautiful, performant, and accessible web applications with modern technologies.
            </p>
          </div>

          <ul aria-label="Skills" className="flex flex-wrap gap-2 lg:gap-3">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:bg-primary/10 sm:text-sm lg:px-4 lg:py-2"
              >
                {skill}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2.5 sm:gap-4">
            <Button asChild size="lg" className="group px-3 text-[13px] min-[370px]:px-5 min-[370px]:text-sm sm:px-8">
              <Link to="/projects">
                View Projects
                <ArrowRight aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border bg-background/75 px-3 text-[13px] hover:bg-muted hover:text-foreground min-[370px]:px-5 min-[370px]:text-sm sm:px-8"
            >
              {cvUrl ? (
                <a href={cvUrl} download="Bhanu-Prakash-CV.pdf">
                  <Download aria-hidden="true" />
                  Download CV
                </a>
              ) : (
                <Link to="/contact">
                  <Mail aria-hidden="true" />
                  Request CV
                </Link>
              )}
            </Button>
          </div>

          <div className="flex gap-3 lg:gap-4 lg:pt-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-muted text-foreground/75 transition-colors hover:border-primary hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Icon aria-hidden="true" className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  );
};

// The photo and both canvases share the 1254 px square of the reference.
const LOOP_MS = 9600;
const TAU = Math.PI * 2;
const SIDE = 1254;
type Context = CanvasRenderingContext2D;
type Point = { x: number; y: number };
type Curve = [number, number][];

// Each edge starts with one point, then two controls and an end point per bend.
// These guides keep the diagonal and the two ends fixed.
const backTop: Curve = [
  [77, 988], [36, 810], [366, 609], [610, 555],
  [759, 517], [936, 450], [1040, 460],
  [1138, 462], [1187, 515], [1173, 627],
];
const backBase: Curve = [
  [119, 991], [41, 837], [382, 660], [622, 616],
  [789, 590], [891, 569], [987, 579],
  [1088, 589], [1097, 610], [1090, 664],
];
const frontTop: Curve = [
  [36, 1066], [147, 1062], [341, 1012], [503, 970],
  [713, 916], [892, 820], [1024, 704],
  [1105, 633], [1141, 595], [1150, 544],
  [1158, 495], [1110, 463], [1040, 460],
];
const frontBase: Curve = [
  [36, 1066], [104, 1146], [353, 1071], [532, 1026],
  [766, 967], [950, 888], [1079, 781],
  [1142, 729], [1173, 674], [1177, 606],
  [1181, 510], [1138, 461], [1040, 460],
];

// Measure the path once. Using distance along the centre keeps the current
// moving smoothly even where the ribbon narrows or turns around the shoulder.
function sampleFlow(top: Curve, base: Curve) {
  function cubic(curve: Curve, i: number, t: number, axis: 0 | 1) {
    const u = 1 - t;
    return u ** 3 * curve[i][axis] + 3 * u * u * t * curve[i + 1][axis]
      + 3 * u * t * t * curve[i + 2][axis] + t ** 3 * curve[i + 3][axis];
  }
  const points: (Point & { dx: number; dy: number; distance: number })[] = [];
  let length = 0, lastX = 0, lastY = 0;
  for (let i = 0; i + 3 < top.length; i += 3) {
    const steps = Math.ceil(Math.hypot(top[i + 3][0] - top[i][0], top[i + 3][1] - top[i][1]) / 4);
    for (let j = i ? 1 : 0; j <= steps; j++) {
      const u = j / steps;
      const x = cubic(top, i, u, 0), y = cubic(top, i, u, 1);
      const dx = cubic(base, i, u, 0) - x, dy = cubic(base, i, u, 1) - y;
      const cx = x + dx * 0.5, cy = y + dy * 0.5;
      if (points.length) length += Math.hypot(cx - lastX, cy - lastY);
      points.push({ x, y, dx, dy, distance: length });
      lastX = cx;
      lastY = cy;
    }
  }
  return points.map(p => ({ ...p, s: p.distance / length }));
}

const frontFlow = sampleFlow(frontTop, frontBase);
const backFlow = sampleFlow(backTop, backBase);

function water(ctx: Context, progress: number, front: boolean) {
  const path = front ? frontFlow : backFlow;
  const time = progress * TAU;
  const count = path.length;
  const { sin, cos } = Math;
  const ramp = (colors: string[]) => {
    const g = ctx.createLinearGradient(70, 0, 1160, 0);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  };
  const body = ramp(['#037b92', '#044480', '#0c2579', '#192584', '#55108b', '#90089f']);
  const surface = ramp(['#3affff', '#00dfff', '#847aff', '#43e7ff', '#975cff', '#ff48f7']);
  const underside = ramp(['#47ffff', '#168ffe', '#c335ff', '#ff36de', '#f038ff', '#ff2abf']);
  const pearl = ramp(['#c3ffff', '#38faff', '#dfcaff', '#feafff', '#c5caff', '#fff1ff']);

  // Long rolling waves with short ripples riding each crest. Widen both
  // sides around the original centreline so the ring itself never rocks.
  const drift = new Float32Array(count);
  const fold = new Float32Array(count);
  const top = new Float32Array(count);
  const bottom = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const s = path[i].s;
    const u = (front ? s : 1 - s) * TAU;
    const wave = 3.75 * u - 6 * time + 0.7 * sin(1.6 * u - 2 * time);
    const ripple = 8.1 * u - 13 * time + 1.35 * sin(wave);
    const taper = Math.min(1, s * 10, (1 - s) * 8);
    drift[i] = 0.19 * sin(wave) + 0.075 * sin(ripple + 1.3);
    fold[i] = 0.14 * cos(2.4 * u - 4 * time) + 0.075 * cos(ripple);
    const swell = taper * (0.083 * sin(wave) + 0.046 * sin(ripple)
      + 0.017 * cos(2 * ripple + 2 * time));
    top[i] = -swell;
    bottom[i] = 1 + swell;
  }

  function trace(lane: Float32Array, reverse = false) {
    for (let j = 0; j < count; j++) {
      const i = reverse ? count - 1 - j : j;
      const p = path[i];
      ctx.lineTo(p.x + lane[i] * p.dx, p.y + lane[i] * p.dy);
    }
  }
  function outline(a: Float32Array, b: Float32Array) {
    ctx.beginPath();
    trace(a);
    trace(b, true);
    ctx.closePath();
  }
  function stroke(width: number, ink: CanvasGradient | string, opacity: number) {
    ctx.lineWidth = width;
    ctx.globalAlpha = opacity;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  ctx.save();
  ctx.lineJoin = 'round';
  for (const border of [top, bottom]) {
    ctx.beginPath();
    trace(border);
    const ink = border === top ? surface : underside;
    stroke(52, ink, 0.036);
    stroke(30, ink, 0.07);
    stroke(15, ink, 0.13);
  }
  outline(top, bottom);
  ctx.fillStyle = body;
  ctx.globalAlpha = 0.77;
  ctx.fill();
  ctx.save();
  ctx.clip();

  const lane = new Float32Array(count);
  const neighbour = new Float32Array(count);
  // Dark troughs next to a bright crest give the water depth, even on mobile.
  for (let i = 0; i < count; i++) {
    const u = (front ? path[i].s : 1 - path[i].s) * TAU;
    lane[i] = 0.48 + drift[i] + 0.5 * fold[i];
    neighbour[i] = lane[i] + 0.26 * sin(4.2 * u - 7 * time + 2 * fold[i]);
  }
  outline(lane, neighbour);
  ctx.fillStyle = '#070b36';
  ctx.globalAlpha = 0.48;
  ctx.fill();

  // The streams separate and rejoin, creating a moving web of caustics.
  ctx.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 7; j++) {
    const offset = 0.075 + j * 0.14;
    for (let i = 0; i < count; i++) {
      const u = TAU * (front ? path[i].s : 1 - path[i].s);
      const cross = sin(6.2 * u - 11 * time + 1.3 * j + 5 * drift[i]);
      const field = drift[i] * cos(j * 0.86) + fold[i] * sin(j * 1.04) + 0.065 * cross;
      const k = offset + field * (0.45 + 0.8 * sin(offset * Math.PI));
      lane[i] = top[i] + k * (bottom[i] - top[i]);
      neighbour[i] = lane[i] + 0.15 * cos(3.4 * u - 5 * time + j + field * 6);
    }
    const ink = j < 4 ? surface : underside;
    outline(lane, neighbour);
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.16;
    ctx.fill();
    const strong = j === 1 || j === 5;
    ctx.beginPath();
    trace(lane);
    stroke(strong ? 16 : 9, ink, strong ? 0.19 : 0.085);
    stroke(strong ? 4.8 : 2, ink, strong ? 0.56 : 0.32);
    stroke(strong ? 1.75 : 0.9, pearl, strong ? 0.85 : 0.4);
  }
  // Thin, tapered reflections roll over each wave's leading edge.
  for (const side of [0, 1]) {
    for (let i = 0; i < count; i++) {
      const u = TAU * (front ? path[i].s : 1 - path[i].s);
      const glint = Math.max(0, cos(5.4 * u - 9 * time + 4 * drift[i] + side * 2));
      const edge = side ? bottom[i] : top[i];
      const inward = side ? -1 : 1;
      lane[i] = edge + inward * (0.09 + 0.035 * sin(11 * u - 17 * time));
      neighbour[i] = lane[i] + inward * 0.16 * glint ** 3;
    }
    outline(lane, neighbour);
    ctx.fillStyle = pearl;
    ctx.globalAlpha = 0.72;
    ctx.fill();
  }
  ctx.restore();
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath();
  trace(top);
  stroke(11, surface, 0.37);
  stroke(4, surface, 0.68);
  stroke(2, '#efffff', 0.87);
  ctx.beginPath();
  trace(bottom);
  stroke(14, underside, 0.33);
  stroke(5, underside, 0.62);
  stroke(2.2, pearl, 0.98);

  // Find an exact position and tangent on the strip by distance.
  function onStream(s: number, k: number) {
    let lo = 0, hi = count - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (s < path[mid].s) hi = mid;
      else lo = mid;
    }
    const a = path[lo], b = path[hi];
    const t = (s - a.s) / (b.s - a.s);
    const y0 = top[lo] + (bottom[lo] - top[lo]) * k;
    const y1 = top[hi] + (bottom[hi] - top[hi]) * k;
    const x = a.x + a.dx * y0, y = a.y + a.dy * y0;
    const dx = b.x + b.dx * y1 - x, dy = b.y + b.dy * y1 - y;
    return { x: x + dx * t, y: y + dy * t, angle: Math.atan2(dy, dx) };
  }

  // Light refracts along the current instead of flashing across the photo.
  ctx.save();
  outline(top, bottom);
  ctx.clip();
  for (let j = 0; j < 6; j++) {
    const f = (progress * 2 + j / 6) % 1;
    const k = 0.5 + 0.35 * sin(3 * time + j * 2.7);
    const p = onStream(front ? f : 1 - f, k);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    const mix = Math.min(1, Math.max(0, (p.x - 310) / 610));
    const tint = `${Math.round(255 * mix)},${Math.round(224 - 197 * mix)},255`;
    for (const [w, h, power] of [[121, 62, 0.53], [87, 17, 0.96], [49, 4, 1]]) {
      ctx.save();
      ctx.scale(w, h);
      const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      light.addColorStop(0, '#ffffff');
      light.addColorStop(0.12, '#ffffffce');
      light.addColorStop(0.49, `rgba(${tint},0.7)`);
      light.addColorStop(1, `rgba(${tint},0)`);
      ctx.globalAlpha = Math.min(1, f * 12, (1 - f) * 10) * power * (front ? 1 : 0.7);
      ctx.fillStyle = light;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();

  // Tiny bubbles follow different currents. A few beads lift off the
  // surface and follow a short ballistic arc back into the water.
  for (let i = 0; i < (front ? 58 : 33); i++) {
    const seed = i * 0.618034;
    const f = (progress * (i % 4 === 0 ? 1 : 2) + seed) % 1;
    const air = i % 5 === 1;
    const age = (progress * 7 + seed * 3) % 1;
    const k = air ? 0.015 : 0.48 + 0.34 * sin(i * 3.4 + 2 * time);
    const p = onStream(front ? f : 1 - f, k);
    const jump = air ? 4 * age * (1 - age) : 0;
    const r = 1.5 + 4.2 * cos(13 * seed) ** 4 + 2.4 * jump;
    const x = p.x + sin(p.angle) * 24 * jump;
    const y = p.y - (22 + 26 * sin(i) ** 2) * jump;
    ctx.globalAlpha = Math.min(1, 12 * f, 12 * (1 - f)) * (air ? jump : 0.65);
    if (air) {
      // Small spray trails the larger drops, following shorter arcs.
      ctx.fillStyle = pearl;
      for (let j = 1; j <= 3; j++) {
        ctx.beginPath();
        ctx.arc(x - j * (4 + 2 * jump), y + 6 * j * jump, r * 0.42 / j, 0, TAU);
        ctx.fill();
      }
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = x < 600 ? '#00d9ff59' : '#df27ff59';
    ctx.fill();
    ctx.lineWidth = air ? 1.7 : 1.2;
    ctx.strokeStyle = pearl;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - 0.29 * r, y - 0.32 * r, 0.36 * r, 0, TAU);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  ctx.restore();

  // Feather the overlapping tips without casting light toward the head.
  ctx.save();
  ctx.resetTransform();
  const scale = ctx.canvas.width / SIDE;
  const x = (front ? 1040 : 84) * scale;
  const y = (front ? 460 : 988) * scale;
  const r = (front ? 98 : 122) * scale;
  const fade = ctx.createRadialGradient(x, y, 37 * scale, x, y, r);
  fade.addColorStop(0, '#000');
  fade.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = fade;
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  ctx.restore();
}

// Only the suit has a rim light. No colour filter is applied to the photo.
function shoulders(ctx: Context, phase: number) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const right of [false, true]) {
    ctx.save();
    if (right) {
      ctx.translate(SIDE, 0);
      ctx.scale(-1, 1);
    }
    const tint = right ? '#ff0bdf' : '#00f0ff';
    const light = ctx.createLinearGradient(0, 640, 0, 1040);
    light.addColorStop(0, tint + '00');
    light.addColorStop(0.3, tint + 'aa');
    light.addColorStop(0.55, tint);
    light.addColorStop(1, tint + '00');
    ctx.beginPath();
    ctx.moveTo(68, 1010);
    ctx.bezierCurveTo(90, 928, 93, 860, 137, 838);
    ctx.bezierCurveTo(276, 783, 439, 731, 481, 638);
    ctx.strokeStyle = light;
    for (const [width, opacity] of [[87, 0.018], [74, 0.03], [60, 0.041], [49, 0.05], [40, 0.062], [32, 0.077], [25, 0.09], [19, 0.096], [14, 0.11], [10, 0.12], [6, 0.105]]) {
      ctx.lineWidth = width;
      ctx.globalAlpha = opacity * (0.85 + 0.15 * Math.cos(phase * 2));
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}

// Vertices follow the lower silhouette, with a gap under the tie.
const stars = [
  [36,1066], [76,1029], [41,1009], [102,980], [67,955], [102,919], [141,904],
  [110,875], [201,860], [198,916], [257,928], [297,988], [198,957], [146,970],
  [170,1020], [198,1044], [155,1083], [240,1082], [50,1135], [112,1098], [148,1097],
  [201,1163], [218,1104], [258,1131], [280,1175], [340,1079], [414,1059], [452,1091],
  [435,1125], [410,1146], [470,1194], [504,1150], [555,1173],
];
const triangles = [
  [0,1,2],[1,2,3],[2,3,4],[3,4,5],[5,6,7],[6,8,9],[6,9,12],[9,10,12],
  [10,11,12],[5,6,13],[3,5,13],[6,12,13],[3,13,14],[1,3,14],[12,13,14],
  [12,14,15],[11,12,15],[1,14,16],[14,15,16],[15,16,17],[0,18,19],[0,1,19],
  [16,19,20],[16,20,22],[16,17,22],[20,21,22],[21,22,23],[17,22,23],[22,23,24],
  [17,23,25],[23,24,25],[25,26,28],[26,27,28],[25,28,29],[28,29,30],[27,28,31],
  [28,30,31],[30,31,32],
];

function drawJacket(ctx: Context, phase: number) {
  shoulders(ctx, phase);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const side of [0, 1]) {
    const points = stars.map(([u, v], i) => {
      const t = i * 3.7 + side * 1.9;
      const x = (side ? SIDE - u : u) + 8 * Math.cos(phase + t);
      const y = v + 9 * Math.sin(phase - t) + side * (9 * Math.sin(t) - 13);
      const pulse = 0.5 + 0.5 * Math.sin(2 * phase - u / 85 + side);
      const accent = u < 91 || (u > 183 && u < 355 && v < 1000) || (u > 245 && u < 375);
      const pink = side ? !accent : accent;
      const hue = (pink ? 302 : 188) + 14 * Math.sin(phase + t);
      return { x, y, pulse, hue, shine: 0.5 + 0.5 * Math.cos(3 * phase + t) };
    });
    const col = (h: number, a: number, l = 60) => `hsla(${Math.round(h)},100%,${l}%,${a})`;
    function glow(p: typeof points[number], radius: number, power: number) {
      const { x, y, hue } = p;
      const r = Math.min(radius, x, SIDE - x, SIDE - y);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, col(hue, power));
      g.addColorStop(0.27, col(hue, power * 0.54));
      g.addColorStop(1, col(hue, 0));
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    for (const i of [12, 14, 20, 25, 28]) {
      glow(points[i], 130, 0.115 + 0.16 * points[i].pulse);
    }
    triangles.forEach(([i, j, k], n) => {
      const a = points[i], b = points[j], c = points[k];
      const intensity = 0.4 + 0.6 * a.pulse;
      const flash = [5, 9, 15, 20, 23, 29, 33, 36].includes(n);
      const fill = ctx.createLinearGradient(a.x, a.y, c.x, c.y);
      fill.addColorStop(0, col(a.hue, flash ? 0.86 * intensity : 0.16 * a.shine));
      fill.addColorStop(1, col(c.hue, 0));
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.lineTo(c.x, c.y);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = flash ? 1.75 : 1.2;
      ctx.strokeStyle = col(b.hue, (flash ? 0.78 : 0.38) * intensity);
      ctx.stroke();
    });
    points.forEach((p, i) => {
      const bright = [0, 1, 10, 12, 14, 20, 23, 24, 25, 30].includes(i);
      const r = (bright ? 3.3 : 1.25) + 1.8 * p.shine;
      glow(p, r * 7.4, 0.47 + 0.48 * p.pulse);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, TAU);
      ctx.fillStyle = bright ? '#fffaff' : col(p.hue, 0.87);
      ctx.fill();
      if (bright && p.shine > 0.35) {
        ctx.strokeStyle = col(p.hue, (p.shine - 0.35) * 0.95, 85);
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p.x - r * 3, p.y);
        ctx.lineTo(p.x + r * 3, p.y);
        ctx.moveTo(p.x, p.y - r * 3);
        ctx.lineTo(p.x, p.y + r * 3);
        ctx.stroke();
      }
    });
  }
  ctx.restore();
}

function drawOrbit(ctx: Context, progress: number, front: boolean) {
  const size = ctx.canvas.width;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.scale(size / SIDE, size / SIDE);
  if (front) drawJacket(ctx, progress * TAU);
  water(ctx, progress, front);
  ctx.restore();
}

function NeonPortrait() {
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const behind = back.current?.getContext('2d');
    const ahead = front.current?.getContext('2d');
    if (!behind || !ahead) return;

    let frame = 0;
    let visible = true;
    let elapsed = 0;
    let previous = 0;

    const paint = () => {
      const progress = (elapsed % LOOP_MS) / LOOP_MS;
      drawOrbit(behind, progress, false);
      drawOrbit(ahead, progress, true);
    };

    const resize = () => {
      const pixels = Math.min(1254, Math.ceil(ahead.canvas.clientWidth * window.devicePixelRatio));
      for (const { canvas } of [behind, ahead]) {
        canvas.width = pixels;
        canvas.height = pixels;
      }
      paint();
    };

    const tick = (now: number) => {
      elapsed += previous ? now - previous : 0;
      previous = now;
      paint();
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!reduced && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const sizeObserver = new ResizeObserver(resize);
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize();
    sizeObserver.observe(ahead.canvas);
    inView.observe(ahead.canvas);
    document.addEventListener('visibilitychange', sync);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      inView.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [reduced]);

  const layer = 'pointer-events-none absolute inset-0 h-full w-full';
  return (
    <div className="relative isolate mx-auto aspect-square w-[94%] max-w-[27rem] lg:order-last lg:max-w-none">
      <canvas ref={back} className={layer} aria-hidden="true" />
      <img
        src={portrait}
        alt="Bhanu Prakash"
        width={1254}
        height={1254}
        className="relative block h-auto w-full -translate-y-[2.8%]"
        style={{ maskImage: 'radial-gradient(ellipse 75% 96% at 50% 4%, black 88%, transparent 100%)' }}
      />
      <canvas ref={front} className={layer} aria-hidden="true" />
    </div>
  );
}

export default Home;
