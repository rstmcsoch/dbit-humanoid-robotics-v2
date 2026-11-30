import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { img } from "../assets";
import { DAY, PARTS } from "../data";
import { cx, H2, Pill, Wrap, Words } from "../lib/ui";

/* ================================================================ ANATOMY: pill tabs swap a circular viewport */
const SPEC_POS = [
  "top-[14%] -left-3 md:-left-12",
  "top-[46%] -right-3 md:-right-14",
  "bottom-[8%] left-[4%] md:left-[2%]",
];

export function Anatomy() {
  const [i, setI] = useState(0);
  const part = PARTS[i];
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <H2>
              <Words text="Taken apart, one piece at a time." />
            </H2>

            <div className="mt-10 flex flex-wrap gap-2">
              {PARTS.map((pt, k) => (
                <button
                  key={pt.id}
                  onClick={() => setI(k)}
                  className={cx(
                    "relative rounded-full border px-6 py-2.5 text-[15px] font-medium transition-colors duration-500",
                    k === i ? "border-ink text-paper" : "border-ink/20 text-ink hover:border-ink/60"
                  )}
                >
                  {k === i && (
                    <motion.span
                      layoutId="anatomy-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{pt.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-10 min-h-[15rem] md:min-h-[14rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={part.id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  <h3 className="font-display text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
                    {part.title}
                  </h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">{part.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto aspect-square w-[min(80vw,600px)]">
              <div className="spin-slower absolute -inset-5 rounded-full border border-dashed border-ink/25">
                <span className="absolute top-0 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
              </div>
              <div className="spin-rev absolute -inset-12 hidden rounded-full border border-ink/10 md:block">
                <span className="absolute bottom-0 left-1/2 size-3 -translate-x-1/2 translate-y-1/2 rounded-full border border-ink bg-paper" />
              </div>

              <div className="grain-l absolute inset-0 overflow-hidden rounded-full bg-graphite">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={part.id}
                    className="absolute inset-0"
                    initial={{ clipPath: "circle(0% at 50% 50%)" }}
                    animate={{ clipPath: "circle(72% at 50% 50%)" }}
                    exit={{ opacity: 0.99, transition: { duration: 1 } }}
                    transition={{ duration: 0.95, ease: [0.3, 0.7, 0.2, 1] }}
                  >
                    <motion.img
                      src={part.img}
                      alt={part.name}
                      className="size-full object-cover"
                      style={{ objectPosition: part.pos }}
                      initial={{ scale: part.zoom * 1.25 }}
                      animate={{ scale: part.zoom }}
                      transition={{ duration: 1.3, ease: [0.2, 0.8, 0.1, 1] }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="popLayout">
                {part.specs.map((s, k) => (
                  <motion.div
                    key={part.id + s}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.35 + k * 0.1 }}
                    className={cx("absolute z-10", SPEC_POS[k])}
                  >
                    <div
                      className={cx(
                        "rounded-full bg-snow px-5 py-2.5 text-sm font-semibold text-ink shadow-[0_12px_36px_rgba(12,13,14,.2)]",
                        k === 0 ? "float-a" : k === 1 ? "float-b" : "float-c"
                      )}
                    >
                      {s}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ================================================================ CAPABILITIES: pinned, slides sideways */
function Copy({ big, unit, title, text }: { big: string; unit: string; title: string; text: string }) {
  return (
    <div className="w-[min(78vw,340px)] shrink-0">
      <div className="font-display text-[clamp(3.6rem,7vw,6.4rem)] leading-none font-semibold tracking-[-0.05em]">
        {big}
        <span className="ml-2 text-[0.3em] font-medium tracking-normal text-paper/60">{unit}</span>
      </div>
      <h3 className="mt-5 font-display text-2xl leading-tight font-semibold tracking-tight md:text-3xl">{title}</h3>
      <p className="mt-4 text-base leading-relaxed text-paper/65">{text}</p>
    </div>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <div className="flex shrink-0 items-center gap-8 md:gap-12">{children}</div>;
}

const GAIT = "M40 180 C 120 50, 200 50, 280 180 S 440 310, 520 180 S 640 50, 680 180";

export function Capabilities() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    const m = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    m();
    const t = setTimeout(m, 500);
    window.addEventListener("resize", m);
    window.addEventListener("load", m);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", m);
      window.removeEventListener("load", m);
    };
  }, []);

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(p, [0, 1], [0, -dist]);

  return (
    <div ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-[8vw] pr-[14vw] pl-[7vw]">
          {/* intro */}
          <div className="w-[min(86vw,560px)] shrink-0">
            <H2>Built for the work, not the demo.</H2>
            <p className="mt-6 max-w-md text-lg text-paper/65">
              Five things we obsess over, because they decide whether a robot is welcome in a kitchen.
            </p>
            <div className="mt-10 flex items-center gap-3 text-sm text-paper/60">
              <span className="relative h-7 w-12 rounded-full border border-paper/30">
                <motion.span
                  className="absolute top-1/2 left-2 size-3 -translate-y-1/2 rounded-full bg-paper"
                  animate={{ x: [0, 20, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                />
              </span>
              Keep scrolling
            </div>
          </div>

          {/* hands: circle */}
          <Panel>
            <div className="grain-l relative aspect-square h-[min(64vh,600px)] shrink-0 overflow-hidden rounded-full bg-graphite">
              <img src={img.hand} alt="DBIT-01 hand holding a cup" className="size-full object-cover" style={{ objectPosition: "60% 50%" }} />
            </div>
            <Copy
              big="16"
              unit="DoF per hand"
              title="Hands that learn the feel of things."
              text="Tendon-driven fingers with 2 g fingertip sensing, plus a camera in each palm for close work where the head can't see."
            />
          </Panel>

          {/* vision: tall pill */}
          <Panel>
            <div className="grain-l relative h-[min(72vh,660px)] shrink-0 overflow-hidden rounded-full bg-graphite" style={{ aspectRatio: "1 / 1.9" }}>
              <img src={img.head} alt="DBIT-01 head" className="size-full object-cover" style={{ objectPosition: "50% 22%" }} />
            </div>
            <Copy
              big="190°"
              unit="view"
              title="Eyes in the head, shoulders and palms."
              text="Eight cameras and a four-microphone array build one picture of the room, and know where the hands are even when they're out of sight."
            />
          </Panel>

          {/* balance: wide pill with animated gait */}
          <Panel>
            <div className="relative h-[min(38vh,340px)] w-[min(84vw,720px)] shrink-0 overflow-hidden rounded-full bg-graphite">
              <svg viewBox="0 0 720 360" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
                {[70, 120, 170].map((r) => (
                  <circle key={r} cx="360" cy="180" r={r} fill="none" stroke="rgba(240,241,242,.07)" strokeWidth="1.5" />
                ))}
                <path d={GAIT} fill="none" stroke="rgba(240,241,242,.22)" strokeWidth="2" />
                <path
                  d={GAIT}
                  fill="none"
                  stroke="#f0f1f2"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray="4 16"
                  style={{ animation: "gait 14s linear infinite" }}
                />
                <circle r="13" fill="#f0f1f2">
                  <animateMotion dur="6s" repeatCount="indefinite" path={GAIT} />
                </circle>
                <circle r="26" fill="none" stroke="rgba(240,241,242,.5)" strokeWidth="1.5">
                  <animateMotion dur="6s" repeatCount="indefinite" path={GAIT} />
                </circle>
              </svg>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-paper/25 px-4 py-1.5 text-xs text-paper/70">
                Centre of mass, live
              </div>
            </div>
            <Copy
              big="1.5"
              unit="m/s"
              title="Balance that recovers, not just stands."
              text="A whole-body controller runs at 200 Hz, shifting weight through stairs, thresholds and the odd bumped elbow."
            />
          </Panel>

          {/* energy: ring gauge */}
          <Panel>
            <div className="relative grid aspect-square h-[min(60vh,540px)] shrink-0 place-items-center rounded-full bg-paper text-ink">
              <svg viewBox="0 0 300 300" className="absolute inset-0 size-full -rotate-90 p-5">
                <circle cx="150" cy="150" r="136" fill="none" stroke="rgba(12,13,14,.1)" strokeWidth="10" />
                <motion.circle
                  cx="150"
                  cy="150"
                  r="136"
                  fill="none"
                  stroke="#0c0d0e"
                  strokeWidth="10"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 0.86 }}
                  viewport={{ once: false, amount: 0.6 }}
                  transition={{ duration: 2.2, ease: [0.2, 0.8, 0.1, 1] }}
                />
              </svg>
              <div className="text-center">
                <div className="font-display text-[clamp(4rem,9vw,7.5rem)] leading-none font-semibold tracking-[-0.06em]">7 h</div>
                <div className="mt-2 text-sm text-steel">swap in 90 s</div>
              </div>
            </div>
            <Copy
              big="2 kW"
              unit="dock"
              title="A torso that is also a battery."
              text="Swap packs in 90 seconds or step onto the wireless dock. Either way, it is ready before the kettle boils."
            />
          </Panel>

          {/* safety: arch */}
          <Panel>
            <div
              className="grain-l relative h-[min(66vh,600px)] shrink-0 overflow-hidden rounded-t-full rounded-b-[4rem] bg-graphite"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img src={img.joint} alt="Soft-goods covered shoulder actuator" className="size-full object-cover" />
            </div>
            <Copy
              big="0"
              unit="pinch points"
              title="Soft where people touch."
              text="Washable fabric over every joint, torque limits you can audit, and arms that give way when pushed."
            />
          </Panel>
        </motion.div>

        {/* progress */}
        <div className="absolute bottom-[6vh] left-1/2 h-1.5 w-40 -translate-x-1/2 overflow-hidden rounded-full bg-paper/15">
          <motion.div style={{ scaleX: p }} className="size-full origin-left rounded-full bg-paper" />
        </div>
      </div>
    </div>
  );
}

/* ================================================================ A DAY: a clock dial turns while the day plays */
export function DayDial() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [idx, setIdx] = useState(0);
  const n = DAY.length;
  const stops = DAY.map((_, i) => i / (n - 1));

  useMotionValueEvent(p, "change", (v) => {
    setIdx(Math.max(0, Math.min(n - 1, Math.round(v * (n - 1)))));
  });

  /* the runner lands exactly on each stop's time */
  const angle = useTransform(p, stops, DAY.map((d) => (d.h / 24) * 360));
  const arc = useTransform(p, stops, DAY.map((d) => d.h / 24));
  const d = DAY[idx];

  const ticks = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const major = i % 2 === 0;
    const r1 = major ? 168 : 176;
    const r2 = 184;
    return { x1: 200 + r1 * Math.sin(a), y1: 200 - r1 * Math.cos(a), x2: 200 + r2 * Math.sin(a), y2: 200 - r2 * Math.cos(a), major };
  });
  const labels = [
    { t: "00", x: 200, y: 54 },
    { t: "06", x: 356, y: 205 },
    { t: "12", x: 200, y: 358 },
    { t: "18", x: 44, y: 205 },
  ];

  return (
    <div ref={ref} className="relative h-[600vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <Wrap className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
          {/* dial */}
          <div className="relative mx-auto aspect-square w-[min(78vw,64vh)]">
            <svg viewBox="0 0 400 400" className="absolute inset-0 size-full text-ink">
              <circle cx="200" cy="200" r="195" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="2" />
              {ticks.map((t, i) => (
                <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="currentColor" strokeOpacity={t.major ? 0.55 : 0.25} strokeWidth={t.major ? 2 : 1.5} strokeLinecap="round" />
              ))}
            </svg>
            <svg viewBox="0 0 400 400" className="absolute inset-0 size-full -rotate-90">
              <motion.circle cx="200" cy="200" r="195" fill="none" stroke="#0c0d0e" strokeWidth="4" strokeLinecap="round" style={{ pathLength: arc }} />
            </svg>

            {/* photo */}
            <div className="grain-l absolute inset-[17%] overflow-hidden rounded-full bg-graphite">
              <AnimatePresence initial={false}>
                <motion.img
                  key={d.time}
                  src={d.img}
                  alt={d.title}
                  className="absolute inset-0 size-full object-cover"
                  initial={{ clipPath: "circle(0% at 50% 50%)", scale: 1.3 }}
                  animate={{ clipPath: "circle(72% at 50% 50%)", scale: 1 }}
                  exit={{ opacity: 0.99, transition: { duration: 0.9 } }}
                  transition={{ duration: 0.8, ease: [0.3, 0.7, 0.2, 1] }}
                />
              </AnimatePresence>
            </div>

            <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 size-full">
              {labels.map((l) => (
                <text key={l.t} x={l.x} y={l.y} textAnchor="middle" fontSize="13" fontWeight="600" fill="#0c0d0e" fillOpacity=".5" fontFamily="var(--font-display)">
                  {l.t}
                </text>
              ))}
            </svg>

            {/* runner */}
            <motion.div style={{ rotate: angle }} className="absolute inset-0">
              <span className="absolute top-[1.25%] left-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink shadow-[0_6px_20px_rgba(12,13,14,.35)] md:size-11">
                <span className="size-2.5 rounded-full bg-paper" />
              </span>
            </motion.div>
          </div>

          {/* copy */}
          <div className="min-h-[22rem]">
            <div className="font-display text-2xl font-semibold tracking-tight text-ash md:text-3xl">A day with DBIT-01</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={d.time}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
              >
                <div className="mt-4 font-display text-[clamp(5rem,13vw,12rem)] leading-[0.85] font-semibold tracking-[-0.07em] tabular-nums">
                  {d.time}
                </div>
                <h3 className="mt-6 font-display text-3xl leading-tight font-semibold tracking-tight md:text-5xl">{d.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-steel">{d.text}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap gap-2">
              {DAY.map((s, i) => (
                <span
                  key={s.time}
                  className={cx(
                    "rounded-full border px-3.5 py-1.5 text-sm font-medium tabular-nums transition-all duration-500",
                    i === idx ? "border-ink bg-ink text-paper" : i < idx ? "border-ink/40 text-ink" : "border-ink/15 text-ash"
                  )}
                >
                  {s.time}
                </span>
              ))}
            </div>
          </div>
        </Wrap>
      </div>
    </div>
  );
}

export function RobotCta() {
  return (
    <div className="mt-10">
      <Pill to="/robot">See the full spec sheet</Pill>
    </div>
  );
}
