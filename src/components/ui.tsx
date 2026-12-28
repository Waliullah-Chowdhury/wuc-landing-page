import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export const ease = [0.16, 1, 0.3, 1] as const;

export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden>
      <path d="M4 3h22l-6 10H4z" fill="#46f23a" />
      <path d="M14 15h22l-6 10H14z" fill="#46f23a" opacity=".92" />
      <path d="M20 27h16v10H8z" fill="#46f23a" />
    </svg>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function SplitWords({
  text,
  className = "",
  delay = 0,
  inView = true,
  start = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  inView?: boolean;
  start?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "115%", rotate: 4 }}
            {...(inView
              ? {
                  whileInView: start ? { y: 0, rotate: 0 } : undefined,
                  viewport: { once: true, margin: "-60px" },
                }
              : { animate: start ? { y: 0, rotate: 0 } : undefined })}
            transition={{ duration: 1.1, delay: delay + i * 0.07, ease }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const color = useTransform(progress, range, ["#6b6b6b", "#ffffff"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

export function ScrollParagraph({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const s = i / words.length;
        const e = s + 1 / words.length;
        return <ScrollWord key={i} word={w} range={[s, e]} progress={scrollYProgress} />;
      })}
    </p>
  );
}

export function Counter({
  to,
  suffix = "",
  prefix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 2.4,
      ease,
      onUpdate: (n) => setV(n),
    });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.4 });
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} style={{ x, y }} onMouseMove={move} onMouseLeave={leave} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12L12 4M5 4h7v7" />
    </svg>
  );
}

export function PrimaryButton({ children, href = "#contact" }: { children: ReactNode; href?: string }) {
  return (
    <Magnetic>
      <a
        href={href}
        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-neon px-7 py-4 font-display text-[15px] font-semibold text-black shadow-[0_0_50px_-8px_rgba(70,242,58,0.8)] transition-shadow duration-500 hover:shadow-[0_0_80px_-4px_rgba(70,242,58,1)]"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
        <span className="relative">{children}</span>
        <span className="relative grid h-7 w-7 place-items-center rounded-full bg-black text-neon transition-transform duration-500 group-hover:rotate-45">
          <Arrow className="h-3.5 w-3.5" />
        </span>
      </a>
    </Magnetic>
  );
}

export function GhostButton({ children, href = "#work" }: { children: ReactNode; href?: string }) {
  return (
    <Magnetic>
      <a
        href={href}
        className="glass inline-flex items-center gap-3 rounded-full px-7 py-4 font-display text-[15px] font-medium text-white/90 transition-colors duration-500 hover:border-neon/60 hover:text-white"
      >
        {children}
      </a>
    </Magnetic>
  );
}

export function SpotCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`spot glass ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.22em] text-white/80">
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 rounded-full bg-neon" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
        <span className="relative h-2 w-2 rounded-full bg-neon" />
      </span>
      {children}
    </div>
  );
}

export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  useEffect(() => {
    const m = (e: globalThis.MouseEvent) => {
      x.set(e.clientX - 250);
      y.set(e.clientY - 250);
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(70,242,58,0.13),transparent_65%)] md:block"
    />
  );
}

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-neon shadow-[0_0_14px_#46f23a]"
    />
  );
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const c = animate(0, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        setTimeout(() => {
          setGone(true);
          onDone();
        }, 250);
      },
    });
    return () => c.stop();
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-black"
      initial={{ y: 0 }}
      animate={gone ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      style={{ pointerEvents: gone ? "none" : "auto" }}
    >
      <div className="flex flex-col items-center gap-8">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1, ease }}
          className="relative"
        >
          <div className="absolute inset-0 -z-10 scale-[2.5] rounded-full bg-neon/30 blur-3xl" />
          <Logo className="h-20 w-20" />
        </motion.div>
        <div className="font-display text-xs font-medium uppercase tracking-[0.5em] text-white/60">
          Waliullah Chowdhury
        </div>
        <div className="h-px w-56 overflow-hidden bg-white/10">
          <div className="h-full bg-neon shadow-[0_0_12px_#46f23a]" style={{ width: `${n}%` }} />
        </div>
        <div className="font-display text-5xl font-semibold tabular-nums metal">{String(n).padStart(3, "0")}</div>
      </div>
    </motion.div>
  );
}
