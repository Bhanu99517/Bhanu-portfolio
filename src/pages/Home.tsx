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
// These paths never depend on time. Only light travels through the glass.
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

function glass(ctx: Context, progress: number, front: boolean) {
  const top = front ? frontTop : backTop;
  const base = front ? frontBase : backBase;
  const ramp = (colors: string[]) => {
    const g = ctx.createLinearGradient(72, 0, 1150, 0);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  };
  const body = ramp(front
    ? ['#05b6d0', '#0d6fcc', '#101572', '#3b127e', '#3924a4', '#6c12ad', '#c407ce']
    : ['#00cbdc', '#143ead', '#4b1096', '#08389d', '#0462ae', '#3e1489', '#c808e5']);
  const upper = ramp(['#31ffff', '#00eaff', '#7274ff', '#e25cff', '#00cdff', '#b85aff', '#ff40ef']);
  const lower = ramp(['#16efff', '#00cfff', '#9a50ff', '#ff20d9', '#ff54f4', '#fe11ed', '#ff4ee9']);
  const rim = ramp(['#bdffff', '#18ffff', '#8276ff', '#ff8cec', '#ffb0ff', '#ff38ff', '#ff88ff']);

  // Interpolate between the two edges so all the fine lines follow the same fold.
  function edge(k: number) {
    return top.map(([x, y], i) => ({
      x: x + k * (base[i][0] - x), y: y + k * (base[i][1] - y),
    }));
  }
  function trace(points: Point[], reverse = false) {
    if (reverse) points.reverse();
    ctx.lineTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i += 3) {
      const a = points[i], b = points[i + 1], c = points[i + 2];
      ctx.bezierCurveTo(a.x, a.y, b.x, b.y, c.x, c.y);
    }
  }
  function outline(a: number, b: number) {
    ctx.beginPath();
    trace(edge(a));
    trace(edge(b), true);
    ctx.closePath();
  }
  function band(a: number, b: number, paint: CanvasGradient, alpha: number) {
    outline(a, b);
    ctx.fillStyle = paint;
    ctx.globalAlpha = alpha;
    ctx.fill();
  }
  function line(k: number, width: number, paint: CanvasGradient | string, alpha: number) {
    ctx.beginPath();
    trace(edge(k));
    ctx.lineWidth = width;
    ctx.strokeStyle = paint;
    ctx.globalAlpha = alpha;
    ctx.stroke();
  }

  ctx.save();
  for (const w of [66, 46, 32, 23, 15, 9]) {
    line(0, w, upper, 0.021);
    line(1, w, lower, 0.029);
  }
  band(0, 1, body, 0.81);
  ctx.globalCompositeOperation = 'lighter';
  for (const width of [0.41, 0.32, 0.25, 0.19, 0.14, 0.1, 0.07, 0.04, 0.025]) {
    band(0, width, upper, 0.105);
    band(1 - width, 1, front ? lower : upper, 0.105);
  }
  line(0.04, 9, upper, 0.34);
  line(0, 2.5, upper, 0.9);
  line(0.076, 1.6, '#f3ffff', 0.79);
  line(0.15, 1.3, upper, 0.83);
  line(0.74, 9, lower, 0.12);
  line(0.86, 2, rim, 0.52);
  line(1, 6, lower, 0.38);
  line(1, 2, '#fff5ff', 0.81);

  // A pair of intersecting reflections follows the long axis of the ribbon.
  const strand = edge(front ? 0.23 : 0.17);
  const shifts = front
    ? [0, 9, 35, 25, 10, -15, 7, 0, 24, 22, 14, 0, 0]
    : [0, 2, 15, 5, -5, 28, 26, 24, 12, 0];
  strand.forEach((p, i) => { p.y += shifts[i]; });
  ctx.beginPath();
  trace(strand);
  for (const [w, a] of [[23, 0.09], [10, 0.25], [3.3, 0.6], [1.3, 0.81]]) {
    ctx.lineWidth = w;
    ctx.globalAlpha = a;
    ctx.strokeStyle = w < 2 ? '#ffffff' : upper;
    ctx.stroke();
  }

  // Reflected streaks are clipped to the glass, never to the face or hair.
  outline(0, 1);
  ctx.clip();
  const lanes = front ? [0.16, 0.74, 0.39, 0.8, 0.14] : [0.14, 0.86, 0.28];
  lanes.forEach((lane, i) => {
    const path = edge(lane);
    const fraction = (progress * 2 + i / lanes.length + (front ? 0.08 : 0.23)) % 1;
    const t = front ? fraction * 2.86 : 2.65 * (1 - fraction);
    const start = Math.floor(t) * 3;
    const [a, b, c, d] = path.slice(start, start + 4);
    const u = t % 1, v = 1 - u;
    const axis = (key: keyof Point) => {
      const p = a[key] * v * v + 2 * b[key] * u * v + c[key] * u * u;
      const q = b[key] * v * v + 2 * c[key] * u * v + d[key] * u * u;
      return { value: p * v + q * u, slope: q - p };
    };
    const x = axis('x'), y = axis('y');
    ctx.save();
    ctx.translate(x.value, y.value);
    ctx.rotate(Math.atan2(y.slope, x.slope));
    ctx.globalAlpha = Math.min(1, 10 * fraction, 10 * (1 - fraction)) * (front ? 1 : 0.65);
    const rgb = x.value < 325 || (lane < 0.25 && x.value < 890) ? '0,240,255' : '255,17,218';
    for (const [w, h, opacity] of [[174, 67, 0.5], [115, 23, 0.85], [69, 6, 1]]) {
      ctx.save();
      ctx.scale(w, h);
      const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      light.addColorStop(0, '#ffffff');
      light.addColorStop(0.17, '#ffffffb0');
      light.addColorStop(0.45, `rgba(${rgb},0.64)`);
      light.addColorStop(1, `rgba(${rgb},0)`);
      ctx.globalAlpha *= opacity;
      ctx.fillStyle = light;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    ctx.restore();
  });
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
  glass(ctx, progress, front);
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
