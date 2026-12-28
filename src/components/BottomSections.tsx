import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import hat from "@/assets/hat.jpg";
import laptop from "@/assets/laptop.jpg";
import city from "@/assets/city.jpg";
import orb from "@/assets/orb.jpg";
import { Arrow, Eyebrow, Logo, PrimaryButton, Reveal, SpotCard, SplitWords, ease } from "./ui";

/* ---------------- SERVICES ---------------- */
const icons = [
  <path key="1" d="M12 3l2.6 5.6L21 9.5l-4.6 4.2L17.6 21 12 17.8 6.4 21l1.2-7.3L3 9.5l6.4-.9z" />,
  <g key="2"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></g>,
  <path key="3" d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  <path key="4" d="M3 20V10M9 20V4M15 20v-8M21 20V7" />,
  <g key="5"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></g>,
  <path key="6" d="M5 12l5 5L20 7" />,
];
const services = [
  { t: "Brand Identity", d: "Logos, color systems, typography and guidelines that make a brand unmistakable." },
  { t: "Web Design & UI/UX", d: "Cinematic interfaces designed to convert — luxury aesthetics with surgical usability." },
  { t: "Web Development", d: "Blazing-fast React and headless builds engineered for scale and flawless motion." },
  { t: "Digital Marketing", d: "Performance campaigns and content that turn attention into recurring revenue." },
  { t: "SEO & Growth", d: "Technical SEO and conversion programs that compound month after month." },
  { t: "Brand Strategy", d: "Positioning, messaging and market research that give you an unfair advantage." },
];

export function Services() {
  return (
    <section id="services" className="relative px-5 py-28 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Reveal><Eyebrow>Our services</Eyebrow></Reveal>
            <h2 className="font-display mt-8 text-5xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-7xl">
              <SplitWords text="Every detail" className="metal" />
              <br />
              <SplitWords text="matters." className="neon-text" delay={0.2} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-lg leading-relaxed text-white/55">
              Colors, fonts, style — we orchestrate all of it into one cohesive identity that works as hard as you do.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={(i % 3) * 0.12}>
              <SpotCard className="group h-full cursor-pointer rounded-3xl p-8 transition-transform duration-700 hover:-translate-y-2">
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl border border-neon/30 bg-neon/10 text-neon transition-all duration-500 group-hover:bg-neon group-hover:text-black group-hover:shadow-[0_0_40px_-4px_#46f23a]">
                      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {icons[i]}
                      </svg>
                    </div>
                    <span className="font-display text-sm text-white/25">0{i + 1}</span>
                  </div>
                  <h3 className="font-display mt-14 text-2xl font-semibold tracking-tight">{s.t}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/50">{s.d}</p>
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-neon opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
                    Explore <Arrow />
                  </div>
                </div>
              </SpotCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- LAPTOP SHOWCASE ---------------- */
export function Showcase() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });
  const rotateX = useTransform(p, [0.1, 0.4, 0.6], [32, 0, 0]);
  const scale = useTransform(p, [0.1, 0.45, 0.9], [0.8, 1.04, 0.95]);
  const y = useTransform(p, [0, 1], [120, -120]);
  const textY = useTransform(p, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden px-5 py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/[0.1] blur-[150px]" />
      <div className="relative mx-auto max-w-6xl text-center">
        <motion.div style={{ y: textY }}>
          <Reveal><Eyebrow>Official website is live</Eyebrow></Reveal>
          <h2 className="font-display mx-auto mt-8 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            <SplitWords text="After months of planning, designing & developing —" className="metal" />{" "}
            <SplitWords text="it's finally live." className="neon-text" delay={0.4} />
          </h2>
        </motion.div>

        <motion.div style={{ y, scale, rotateX, transformPerspective: 1400 }} className="relative mx-auto mt-20 max-w-5xl">
          <div className="absolute -inset-6 -z-10 rounded-[40px] bg-neon/20 blur-3xl" />
          <div className="overflow-hidden rounded-[28px] border border-white/10 shadow-[0_60px_120px_-30px_rgba(70,242,58,0.35)]">
            <img src={laptop} alt="WUC Digital Solutions website on a laptop" className="w-full" />
          </div>
          <div className="glass animate-float absolute -left-3 top-[12%] hidden rounded-2xl px-5 py-4 text-left sm:block lg:-left-10">
            <div className="text-[11px] uppercase tracking-widest text-white/50">Conversion</div>
            <div className="font-display text-3xl font-semibold text-neon">+312%</div>
          </div>
          <div className="glass animate-float-b absolute -right-3 bottom-[16%] hidden rounded-2xl px-5 py-4 text-left sm:block lg:-right-10">
            <div className="text-[11px] uppercase tracking-widest text-white/50">Load time</div>
            <div className="font-display text-3xl font-semibold text-neon">0.4s</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- STAND OUT (hat) ---------------- */
export function StandOut() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.1, 1.0]);
  const textY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const op = useTransform(scrollYProgress, [0.15, 0.35, 0.7, 0.9], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative flex h-[130vh] min-h-[860px] items-center justify-center overflow-hidden">
      <motion.img
        src={hat}
        alt="A crowd of anonymous figures with one wearing a glowing green hat"
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#050505_95%)]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#050505] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050505] to-transparent" />
      <div className="absolute inset-0 bg-black/30" />

      <motion.div style={{ y: textY, opacity: op }} className="relative z-10 px-5 text-center">
        <div className="flex justify-center"><Eyebrow>Be the green hat</Eyebrow></div>
        <h2 className="font-display mt-8 text-5xl font-semibold leading-[1] tracking-[-0.03em] sm:text-7xl lg:text-[110px]">
          <span className="metal block">Don't blend in.</span>
          <span className="neon-text block">Be remembered.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-md text-lg text-white/70">
          In a sea of identical brands, the one that dares to be different wins every time.
        </p>
      </motion.div>
    </section>
  );
}

/* ---------------- WORK ---------------- */
const work = [
  { img: city, t: "Obsidian Towers", c: "Real Estate · Brand & Web", cls: "lg:col-span-2 aspect-[16/10]", pos: "object-[50%_30%]" },
  { img: orb, t: "Verde Labs", c: "Fintech · Identity", cls: "aspect-[4/5] lg:aspect-auto", pos: "object-center" },
  { img: laptop, t: "WUC Digital", c: "Agency · Web Experience", cls: "aspect-[4/3]", pos: "object-center" },
  { img: hat, t: "The Green Hat", c: "Campaign · Social & Motion", cls: "lg:col-span-2 aspect-[16/10] lg:aspect-auto", pos: "object-[50%_20%]" },
];

export function Work() {
  return (
    <section id="work" className="relative px-5 py-28 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Reveal><Eyebrow>Selected work</Eyebrow></Reveal>
            <h2 className="font-display mt-8 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">
              <SplitWords text="Portfolio" className="metal" />{" "}
              <SplitWords text="of legends." className="neon-text" delay={0.2} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <a href="#contact" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-medium transition-colors hover:border-neon/60">
              View all projects <Arrow />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3 lg:auto-rows-[340px]">
          {work.map((w, i) => (
            <Reveal key={w.t} delay={(i % 2) * 0.12} className={w.cls.includes("col-span-2") ? "lg:col-span-2" : ""}>
              <a href="#contact" className={`group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-black ${w.cls.replace("lg:col-span-2", "")}`}>
                <img
                  src={w.img}
                  alt={w.t}
                  className={`absolute inset-0 h-full w-full object-cover ${w.pos} transition-transform duration-[1400ms] ease-out group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                <div className="absolute inset-0 bg-neon/0 mix-blend-overlay transition-colors duration-700 group-hover:bg-neon/30" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-neon">{w.c}</div>
                    <div className="font-display mt-2 text-2xl font-semibold sm:text-3xl">{w.t}</div>
                  </div>
                  <div className="grid h-12 w-12 -translate-x-2 translate-y-2 place-items-center rounded-full bg-neon text-black opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100">
                    <Arrow className="h-5 w-5" />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PROCESS ---------------- */
const steps = [
  { n: "01", t: "Discover", d: "Deep-dive into your market, audience and ambition to find the gap only you can fill." },
  { n: "02", t: "Design", d: "Identity, typography and interface crafted pixel by pixel into a luxurious visual system." },
  { n: "03", t: "Develop", d: "Performance-obsessed engineering with silky animation and rock-solid architecture." },
  { n: "04", t: "Dominate", d: "Launch, market and optimize — turning your brand into the one everyone remembers." },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="process" className="relative px-5 py-28 sm:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="flex justify-center"><Reveal><Eyebrow>How we work</Eyebrow></Reveal></div>
          <h2 className="font-display mt-8 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">
            <SplitWords text="From idea to" className="metal" />{" "}
            <SplitWords text="icon." className="neon-text" delay={0.25} />
          </h2>
        </div>
        <div ref={ref} className="relative mt-24">
          {/* horizontal line (desktop) */}
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block">
            <motion.div style={{ width: w }} className="h-full bg-neon shadow-[0_0_14px_#46f23a]" />
          </div>
          {/* vertical line (mobile) */}
          <div className="absolute bottom-0 left-[27px] top-0 w-px bg-white/10 lg:hidden">
            <motion.div style={{ height: h }} className="w-full bg-neon shadow-[0_0_14px_#46f23a]" />
          </div>
          <div className="grid gap-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.15}>
                <div className="relative pl-20 lg:pl-0">
                  <div className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full border border-neon/50 bg-black font-display text-sm font-semibold text-neon shadow-[0_0_30px_-6px_#46f23a] lg:relative">
                    {s.n}
                  </div>
                  <h3 className="font-display text-2xl font-semibold lg:mt-8">{s.t}</h3>
                  <p className="mt-3 leading-relaxed text-white/50">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRICING ---------------- */
const plans = [
  {
    n: "Essence",
    p: "$2,500",
    d: "A flawless launchpad for emerging brands.",
    f: ["Logo & brand mini-kit", "5-page luxury website", "Responsive & SEO-ready", "2 revision rounds"],
  },
  {
    n: "Signature",
    p: "$7,500",
    d: "The full premium identity and web experience.",
    f: ["Complete brand identity system", "Custom animated website", "Motion & micro-interactions", "Copywriting & strategy", "30 days priority support"],
    hot: true,
  },
  {
    n: "Maison",
    p: "Custom",
    d: "A bespoke, end-to-end partnership at scale.",
    f: ["Dedicated creative team", "Brand, web, app & campaigns", "Performance marketing", "Quarterly growth reviews"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative px-5 py-28 sm:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon/[0.07] blur-[140px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="text-center">
          <div className="flex justify-center"><Reveal><Eyebrow>Investment</Eyebrow></Reveal></div>
          <h2 className="font-display mt-8 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">
            <SplitWords text="Priced like" className="metal" />{" "}
            <SplitWords text="a premium." className="neon-text" delay={0.25} />
          </h2>
        </div>
        <div className="mt-20 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.12} className="h-full">
              <div
                className={`relative h-full rounded-3xl p-9 transition-transform duration-700 hover:-translate-y-2 ${
                  p.hot ? "spin-border bg-gradient-to-b from-neon/[0.12] to-black lg:-my-4 lg:py-13" : "glass"
                }`}
              >
                {p.hot && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-neon px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-black">
                    Most chosen
                  </div>
                )}
                <div className="font-display text-lg text-white/70">{p.n}</div>
                <div className={`font-display mt-3 text-6xl font-semibold tracking-tight ${p.hot ? "neon-text" : "metal"}`}>{p.p}</div>
                <p className="mt-3 text-white/50">{p.d}</p>
                <div className="my-8 h-px bg-white/10" />
                <ul className="space-y-4">
                  {p.f.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-white/80">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-neon/15 text-neon">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5l2.2 2.2L9.5 3.5" /></svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`mt-10 flex items-center justify-center gap-2 rounded-full py-4 font-display font-semibold transition-all duration-500 ${
                    p.hot
                      ? "bg-neon text-black shadow-[0_0_40px_-8px_#46f23a] hover:shadow-[0_0_70px_-4px_#46f23a]"
                      : "border border-white/15 hover:border-neon hover:text-neon"
                  }`}
                >
                  Get started <Arrow />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */
export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const rot = useTransform(scrollYProgress, [0, 1], [-40, 20]);
  const sc = useTransform(scrollYProgress, [0, 1], [0.7, 1.05]);
  useMotionValueEvent(scrollYProgress, "change", () => {});
  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-5 py-36 sm:py-52">
      <motion.img
        src={orb}
        alt=""
        style={{ rotate: rot, scale: sc, maskImage: "radial-gradient(circle, #000 45%, transparent 70%)", WebkitMaskImage: "radial-gradient(circle, #000 45%, transparent 70%)" }}
        className="pointer-events-none absolute left-1/2 top-1/2 w-[min(1100px,160vw)] -translate-x-1/2 -translate-y-1/2 opacity-60 mix-blend-screen"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#050505_80%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="flex justify-center"><Reveal><Eyebrow>Let's talk</Eyebrow></Reveal></div>
        <h2 className="font-display mt-8 text-5xl font-semibold leading-[1] tracking-[-0.03em] sm:text-7xl lg:text-[104px]">
          <SplitWords text="DM us to" className="metal" />
          <br />
          <SplitWords text="create yours!" className="neon-text" delay={0.25} />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-lg text-lg text-white/60">
            Only a handful of projects are accepted each quarter. Reserve your place before the green hat is taken.
          </p>
        </Reveal>
        <Reveal delay={0.45} className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <PrimaryButton href="mailto:hello@waliullahchowdhury.agency">Start your project</PrimaryButton>
            <a
              href="mailto:hello@waliullahchowdhury.agency"
              className="glass rounded-full px-7 py-4 font-display text-[15px] text-white/80 transition-colors hover:border-neon/60"
            >
              hello@waliullahchowdhury.agency
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] px-5 pb-10 pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div>
                <div className="font-display text-sm font-semibold uppercase tracking-[0.2em]">Waliullah Chowdhury</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/45">Creative | Development | Marketing</div>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-white/45">Luxury digital experiences for brands that refuse to blend in.</p>
          </div>
          {[
            { h: "Explore", l: ["Home", "Services", "Portfolio", "Process", "Pricing"] },
            { h: "Services", l: ["Brand Identity", "Web Design", "Development", "Marketing"] },
            { h: "Connect", l: ["Instagram", "Behance", "LinkedIn", "Dribbble"] },
          ].map((c) => (
            <div key={c.h}>
              <div className="font-display text-sm uppercase tracking-[0.2em] text-white/40">{c.h}</div>
              <ul className="mt-5 space-y-3">
                {c.l.map((x) => (
                  <li key={x}>
                    <a href="#home" className="group inline-flex items-center gap-1 text-white/70 transition-colors hover:text-neon">
                      {x}
                      <Arrow className="h-3 w-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="font-display metal mt-20 select-none text-center text-[22vw] font-bold leading-[0.8] tracking-tighter opacity-[0.12]">WUC</div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm text-white/40 sm:flex-row">
          <div>© 2026 waliullahChowdhuryAgency. All rights reserved.</div>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-neon">
            Back to top <Arrow />
          </a>
        </div>
      </div>
    </footer>
  );
}

export { ease };
