import { useEffect, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import orb from "@/assets/orb.jpg";
import {
  Arrow,
  Counter,
  Eyebrow,
  GhostButton,
  Logo,
  PrimaryButton,
  Reveal,
  ScrollParagraph,
  SplitWords,
  ease,
} from "./ui";

const links = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
];

export function Nav({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 1.1, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-[60] flex justify-center px-4 pt-4"
    >
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 pl-5 transition-all duration-700 ${
          scrolled ? "glass bg-black/50 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]" : "border border-transparent"
        }`}
      >
        <a href="#home" className="flex items-center gap-3">
          <Logo className="h-9 w-9" />
          <div className="leading-none">
            <div className="font-display text-[13px] font-semibold uppercase tracking-[0.18em]">Waliullah Chowdhury</div>
            <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/45">Creative | Development | Marketing</div>
          </div>
        </a>
        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="group relative font-display text-[14px] font-medium text-white/70 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-neon transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full bg-neon px-5 py-2.5 font-display text-[13px] font-semibold text-black shadow-[0_0_30px_-6px_#46f23a] transition-transform duration-500 hover:scale-105 sm:block"
          >
            Get a Quote
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
            aria-label="Menu"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-white transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-3 h-px w-4 bg-white transition-all ${open ? "top-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass absolute left-4 right-4 top-20 rounded-3xl bg-black/80 p-6 lg:hidden"
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-4 font-display text-2xl text-white/90 last:border-0"
            >
              {l.label}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}

function FloatCard({
  className,
  big,
  small,
  delay,
  float,
}: {
  className: string;
  big: string;
  small: string;
  delay: number;
  float: "a" | "b";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.2, delay, ease }}
      className={`absolute z-20 ${className}`}
    >
      <div className={`glass rounded-2xl px-6 py-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ${float === "a" ? "animate-float" : "animate-float-b"}`}>
        <div className="font-display text-3xl font-semibold text-neon">{big}</div>
        <div className="mt-1 text-[12px] leading-tight text-white/60">{small}</div>
      </div>
    </motion.div>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const ox = useTransform(sx, [-1, 1], [-26, 26]);
  const oy = useTransform(sy, [-1, 1], [-18, 18]);
  const rot = useTransform(sx, [-1, 1], [-4, 4]);
  const { scrollY } = useScroll();
  const scrollOrb = useTransform(scrollY, [0, 900], [0, 180]);
  const scrollText = useTransform(scrollY, [0, 700], [0, -90]);
  const fade = useTransform(scrollY, [0, 650], [1, 0]);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden pt-32 sm:pt-36"
      onMouseMove={(e) => {
        mx.set((e.clientX / window.innerWidth) * 2 - 1);
        my.set((e.clientY / window.innerHeight) * 2 - 1);
      }}
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[55%] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-neon/[0.12] blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
          }}
        />
      </div>

      {/* orb */}
      <motion.div
        style={{ y: scrollOrb, opacity: fade }}
        className="pointer-events-none absolute bottom-[-8%] left-1/2 w-[min(1000px,150vw)] -translate-x-1/2 sm:bottom-[-24%]"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -25 }}
          animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 2.2, ease }}
        >
          <motion.div style={{ x: ox, y: oy, rotate: rot }} className="animate-float">
            <img
              src={orb}
              alt=""
              className="w-full select-none mix-blend-screen"
              style={{
                maskImage: "radial-gradient(circle at 50% 50%, #000 52%, transparent 72%)",
                WebkitMaskImage: "radial-gradient(circle at 50% 50%, #000 52%, transparent 72%)",
              }}
            />
          </motion.div>
        </motion.div>
        {/* orbiting dashed rings */}
        <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-neon/25" />
        <div className="absolute left-1/2 top-1/2 h-[96%] w-[96%] -translate-x-1/2 -translate-y-1/2 animate-spin-rev rounded-full border border-white/[0.07]">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon shadow-[0_0_20px_6px_#46f23a]" />
        </div>
      </motion.div>

      <FloatCard className="left-[4%] top-[58%] hidden md:block lg:left-[10%]" big="80%" small={"Technology\nefficiency"} delay={1.8} float="a" />
      <FloatCard className="right-[4%] top-[50%] hidden md:block lg:right-[10%]" big="240+" small={"Global agency\npartners"} delay={2} float="b" />
      <FloatCard className="right-[14%] top-[78%] hidden lg:block" big="4.9★" small="Client rating" delay={2.2} float="a" />

      <motion.div style={{ y: scrollText, opacity: fade }} className="relative z-10 flex flex-col items-center px-5 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, ease, delay: 0.3 }}>
          <Eyebrow>We are live now</Eyebrow>
        </motion.div>

        <h1 className="font-display mt-8 max-w-5xl text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl lg:text-[104px]">
          <SplitWords text="Your Brand" className="metal" inView={false} start={ready} delay={0.4} />
          <br />
          <SplitWords text="Deserves to" className="metal" inView={false} start={ready} delay={0.6} />{" "}
          <SplitWords text="Stand Out." className="neon-text" inView={false} start={ready} delay={0.85} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease, delay: 1.2 }}
          className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/60 sm:text-lg"
        >
          After months of planning, designing and developing — colors, fonts, style, every detail matters.{" "}
          <span className="text-neon">Let's build a brand identity that works.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease, delay: 1.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <PrimaryButton>Let's Contact Us</PrimaryButton>
          <GhostButton>
            More About Us <Arrow />
          </GhostButton>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2.6 }}
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/40 sm:flex"
      >
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-white/10">
          <motion.span
            className="absolute left-0 top-0 h-5 w-px bg-neon"
            animate={{ y: [-20, 50] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}

const words = ["Brand Identity", "Web Design", "Development", "Digital Marketing", "Motion", "Strategy", "E-Commerce", "SEO"];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <section className="relative border-y border-white/[0.07] bg-black py-7">
      <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="animate-marquee flex shrink-0 items-center whitespace-nowrap">
          {row.concat(row).map((w, i) => (
            <div key={i} className="flex items-center">
              <span className="font-display px-8 text-3xl font-medium tracking-tight text-white/80 sm:text-5xl">{w}</span>
              <Logo className="h-6 w-6 opacity-90" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stats = [
  { to: 240, suffix: "+", label: "Agency partners" },
  { to: 80, suffix: "%", label: "Technology efficiency" },
  { to: 1200, suffix: "+", label: "Brands elevated" },
  { to: 12, suffix: "M+", prefix: "$", label: "Revenue generated" },
];

export function About() {
  return (
    <section className="relative px-5 py-32 sm:py-44">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>About us</Eyebrow>
        </Reveal>
        <ScrollParagraph
          className="font-display mt-10 text-[30px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-5xl lg:text-[68px]"
          text="We craft luxury digital experiences that turn ordinary companies into unforgettable brands. Every pixel, every word, every motion is engineered to make you stand out from the crowd."
        />
        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} y={30} className="bg-[#070707]">
              <div className="group relative p-8 sm:p-10">
                <div className="absolute inset-0 bg-gradient-to-b from-neon/0 to-neon/0 transition-all duration-700 group-hover:to-neon/10" />
                <div className="font-display relative text-5xl font-semibold tracking-tight metal sm:text-6xl">
                  <Counter to={s.to} suffix={s.suffix} prefix={s.prefix} />
                </div>
                <div className="relative mt-3 text-sm text-white/50">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
