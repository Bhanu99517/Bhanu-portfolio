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

// The glass stays at a fixed angle while the reflections rotate inside it.
const LOOP_MS = 9600;
const TAU = Math.PI * 2;

function drawOrbit(ctx: CanvasRenderingContext2D, progress: number, front: boolean) {
  const phase = TAU * progress;
  const { cos, sin, PI } = Math;
  const pitch = 0.305;
  const tilt = -10 * PI / 180; // Left lower, right slightly higher.
  const first = front ? 0 : PI;
  const last = first + PI;
  const size = ctx.canvas.width;

  ctx.clearRect(0, 0, size, ctx.canvas.height);
  ctx.save();
  ctx.scale(size / 1000, size / 1000);
  ctx.translate(500, 650);
  ctx.rotate(tilt);

  // Fix the band and its thickness in place on both sides of the photo.
  function point(angle: number, lane = 0) {
    const depth = sin(angle);
    const scale = 1 / (1 - depth * 0.064);
    const twist = sin(3 * angle);
    const lift = 21 + 8 * twist + 5 * cos(angle);
    return {
      x: (466 + lane * 11) * cos(angle) * scale,
      y: (466 * pitch * depth + lane * (lift + 10 * depth)) * scale,
    };
  }

  type Lane = number | ((angle: number) => number);
  function trace(from: number, to: number, lane: Lane, steps = 80) {
    for (let i = 0; i <= steps; i++) {
      const angle = from + (to - from) * i / steps;
      const p = point(angle, typeof lane === 'number' ? lane : lane(angle));
      ctx.lineTo(p.x, p.y);
    }
  }

  const gradient = (colors: string[]) => {
    const g = ctx.createLinearGradient(-472, 0, 472, 0);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    return g;
  };
  const neon = gradient(['#00f8ff', '#00d4ff', '#395cff', '#c51aff', '#ff11eb']);
  const edge = gradient(['#c9ffff', '#2cfaff', '#81abff', '#ffc5ff', '#ff67fa']);

  function line(lane: Lane, width: number, paint: string | CanvasGradient, opacity: number) {
    ctx.beginPath();
    trace(first, last, lane);
    ctx.strokeStyle = paint;
    ctx.globalAlpha = opacity;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function band(a: number, b: number, paint: string | CanvasGradient, opacity: number) {
    ctx.beginPath();
    trace(first, last, a);
    trace(last, first, b);
    ctx.closePath();
    ctx.fillStyle = paint;
    ctx.globalAlpha = opacity;
    ctx.fill();
  }

  // Translucent body, coloured edges and refracted strands.
  for (const spread of [2.05, 1.72, 1.5, 1.32, 1.18, 1.09]) {
    band(-spread, spread, neon, 0.082 / (spread * spread));
  }
  band(-1, 1, '#0b1134', 0.52);
  band(-1, 1, neon, 0.27);
  for (const step of [0.14, 0.44, 0.61, 0.74, 0.86, 0.94]) {
    band(step, 1, neon, 0.27);
    band(-1, -step, edge, 0.1);
  }
  ctx.globalCompositeOperation = 'lighter';
  line(-1, 11, neon, 0.13);
  line(-1, 2.5, edge, 0.77);
  line(1, 10, neon, 0.24);
  line(1, 2.8, edge, 0.89);
  line(-0.81, 1.3, '#ffffff', 0.58);
  line(0.72, 1.7, edge, 0.78);
  line(-1.52, 1.1, edge, 0.48);

  // Curved caustics inside the glass.
  const prism = gradient(['#00eaff33', '#0bbfff93', '#00ffff', '#ff28ee', '#fc99ff', '#c65aff66']);
  const filament = (angle: number) =>
    0.78 * sin(3 * (angle + phase)) + 0.14 * cos(8 * (angle + phase));
  line(filament, 27, prism, 0.105);
  line(filament, 12, prism, 0.24);
  line(filament, 4, prism, 0.53);
  line(filament, 1.65, '#efffff', 0.76);
  line(angle => filament(angle) - 0.16, 1.2, edge, 0.39);

  // Highlights follow the same projected path and disappear behind the portrait.
  for (let i = 0; i < 4; i++) {
    const t = ((-3 * phase + i * PI / 2) % TAU + TAU) % TAU;
    const lane = i % 2 ? -0.88 : 0.81;
    const hue = 238 + 55 * Math.tanh(4 * cos(t));
    const tint = (opacity: number) => `hsla(${hue}, 100%, 61%, ${opacity})`;
    for (let j = 0; j < 2; j++) {
      const head = t - j * TAU;
      const a = Math.max(first, head);
      const b = Math.min(last, head + 1.12);
      if (b <= a) continue;
      const start = point(head, lane);
      const end = point(head + 1.12, lane);
      const streak = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      streak.addColorStop(0, '#ffffff');
      streak.addColorStop(0.3, tint(1));
      streak.addColorStop(1, tint(0));
      ctx.beginPath();
      trace(a, b, lane, 35);
      ctx.strokeStyle = streak;
      for (const [width, alpha] of [[33, 0.09], [15, 0.2], [6, 0.51], [2, 0.88]]) {
        ctx.lineWidth = width;
        ctx.globalAlpha = alpha;
        ctx.stroke();
      }
    }
    if (t < first || t >= last) continue;
    const { x, y } = point(t, lane);
    const radius = (i % 2 ? 42 : 66) * (0.53 + 0.46 * Math.abs(sin(t)));
    const flare = ctx.createRadialGradient(x, y, 0, x, y, radius);
    flare.addColorStop(0, '#ffffff');
    flare.addColorStop(0.065, '#ffffffee');
    flare.addColorStop(0.18, tint(0.57));
    flare.addColorStop(0.5, tint(0.21));
    flare.addColorStop(1, tint(0));
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = flare;
    ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
  }
  // A few small fragments orbit just outside the glass.
  for (let i = 0; i < 32; i++) {
    const angle = (i * 2.4 + TAU * 2 - phase * (1 + i % 2)) % TAU;
    if (angle < first || angle >= last) continue;
    const { x, y } = point(angle, (i % 2 ? 1 : -1) * (1.22 + 0.72 * sin(i * 11) ** 2));
    const r = 0.9 + 1.4 * cos(i + phase * 3) ** 4;
    ctx.fillStyle = edge;
    ctx.globalAlpha = 0.6 + 0.32 * sin(phase * 3 + i);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  ctx.restore();
}

// Follow the rounded jacket edge at any size. Leave both ring canvases unmasked.
const portraitFade = `radial-gradient(
  ellipse 100% 62% at 50% 36%,
  #000 68%,
  rgba(0, 0, 0, 0.92) 74%,
  rgba(0, 0, 0, 0.5) 84%,
  rgba(0, 0, 0, 0.08) 94%,
  transparent 100%
)`;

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
        canvas.height = Math.round(pixels * 0.9);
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
    <div className="relative isolate mx-auto w-full max-w-[27rem] lg:order-last lg:max-w-none">
      <div aria-hidden="true" className="absolute inset-[14%] -z-10 rounded-full bg-gradient-to-r from-glow-cyan/20 via-transparent to-glow-magenta/25 blur-3xl" />
      <canvas ref={back} className={layer} aria-hidden="true" />
      <img
        src={portrait}
        alt="Bhanu Prakash"
        width={1254}
        height={1254}
        className="relative mx-auto block h-auto w-[90%]"
        style={{ WebkitMaskImage: portraitFade, maskImage: portraitFade }}
      />
      <canvas ref={front} className={layer} aria-hidden="true" />
    </div>
  );
}

export default Home;
