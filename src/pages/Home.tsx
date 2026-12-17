import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import portrait from '@/assets/bhanu-neon.webp';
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
        {/* One transparent portrait. It comes first on phones and moves right at 1024px. */}
        <div className="relative isolate mx-auto w-full max-w-[27rem] lg:order-last lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[14%] -z-10 rounded-full bg-gradient-to-r from-glow-cyan/20 via-transparent to-glow-magenta/25 blur-3xl"
          />
          <img
            src={portrait}
            alt="Bhanu Prakash"
            width={1254}
            height={1254}
            className="block h-auto w-full"
          />
        </div>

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

export default Home;
