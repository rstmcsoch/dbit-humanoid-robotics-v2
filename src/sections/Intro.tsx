import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";
import { img } from "../assets";
import { BUBBLES, TASKS_A, TASKS_B } from "../data";
import { useReady } from "../lib/ready";
import { CircularText, CountUp, cx, H2, Mark, Pill, Wrap, Words } from "../lib/ui";

/* ================================================================ HERO */
function Line({ children, delay, ready }: { children: ReactNode; delay: number; ready: boolean }) {
  return (
    <span className="-my-[0.1em] block overflow-hidden py-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "112%" }}
        animate={{ y: ready ? 0 : "112%" }}
        transition={{ duration: 1.25, ease: [0.2, 0.8, 0.1, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FloatTag({
  y,
  className,
  float,
  children,
}: {
  y: MotionValue<number>;
  className: string;
  float: string;
  children: ReactNode;
}) {
  return (
    <motion.div style={{ y }} className={cx("absolute z-20", className)}>
      <div
        className={cx(
          float,
          "flex items-center gap-2 rounded-full border border-ink/10 bg-snow px-4 py-2.5 text-sm font-semibold shadow-[0_10px_30px_rgba(12,13,14,.12)]"
        )}
      >
        {children}
      </div>
    </motion.div>
  );
}

export function Hero() {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const frameY = useTransform(p, [0, 1], [0, -110]);
  const imgY = useTransform(p, [0, 1], ["0%", "12%"]);
  const imgScale = useTransform(p, [0, 1], [1.02, 1.26]);
  const wordX = useTransform(p, [0, 1], ["0%", "-24%"]);
  const textY = useTransform(p, [0, 1], [0, 140]);
  const t1 = useTransform(p, [0, 1], [0, -200]);
  const t2 = useTransform(p, [0, 1], [0, -60]);
  const t3 = useTransform(p, [0, 1], [0, -130]);
  const ringScale = useTransform(p, [0, 1], [1, 1.35]);

  return (
    <section ref={ref} className="grain relative min-h-[112svh] overflow-clip bg-paper pt-28 pb-24 md:pt-32">
      {/* oversized outline wordmark that slides sideways */}
      <motion.div
        style={{ x: wordX, "--stroke": "rgba(12,13,14,.13)" } as never}
        className="text-stroke pointer-events-none absolute -bottom-[5vw] left-[2vw] font-display text-[34vw] leading-none font-bold tracking-[-0.06em] whitespace-nowrap select-none"
        aria-hidden
      >
        DBIT
      </motion.div>

      <Wrap className="relative grid min-h-[calc(100svh-9rem)] items-center gap-14 lg:grid-cols-12">
        {/* copy */}
        <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-ink/15 bg-snow py-1.5 pr-5 pl-1.5 text-sm font-medium"
          >
            <span className="grid size-8 place-items-center rounded-full bg-ink text-paper">
              <Mark className="size-4" />
            </span>
            A DYPOL LABS company
          </motion.div>

          <h1 className="font-display text-[clamp(3.1rem,8vw,8rem)] leading-[0.9] font-semibold tracking-[-0.055em]">
            <Line ready={ready} delay={0.15}>
              Help, in a
            </Line>
            <Line ready={ready} delay={0.3}>
              human shape.
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-9 max-w-[34rem] text-lg leading-relaxed text-steel md:text-xl"
          >
            DBIT designs, researches and builds humanoid robots that take on the daily work of homes, clinics and
            shops, from the actuator to the AI that drives it.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Pill to="/robot" size="lg">
              Meet DBIT-01
            </Pill>
            <Pill scroll="unbox" size="lg" variant="outline">
              Watch it unbox
            </Pill>
          </motion.div>
        </motion.div>

        {/* robot in a pill window */}
        <motion.div
          style={{ y: frameY }}
          initial={{ scale: 0.78, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.2, 0.8, 0.1, 1], delay: 0.35 }}
          className="relative mx-auto w-[min(74vw,430px)] lg:col-span-5 lg:ml-auto"
        >
          <div className="relative aspect-[3/4.15]">
            <motion.div
              style={{ scale: ringScale }}
              className="spin-slower absolute top-1/2 left-1/2 aspect-square w-[142%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/25"
            />
            <div className="absolute -inset-4 rounded-full border border-ink/10" />

            <div className="grain absolute inset-0 overflow-hidden rounded-full bg-mist">
              <motion.img
                src={img.hero}
                alt="DBIT-01 humanoid robot standing in a studio"
                style={{ y: imgY, scale: imgScale }}
                className="size-full origin-bottom object-cover object-top"
                fetchPriority="high"
              />
            </div>

            {/* spinning credit badge */}
            <div className="absolute bottom-[10%] -left-6 z-20 grid size-[132px] place-items-center rounded-full bg-ink text-paper shadow-[0_20px_50px_rgba(0,0,0,.3)] md:-left-20 md:size-[170px]">
              <CircularText
                text="DBIT · A DYPOL LABS COMPANY · HUMANOID ROBOTICS · "
                size={170}
                className="spin-slow absolute inset-0 size-full p-2"
              />
              <Mark className="size-9 md:size-11" />
            </div>

            <FloatTag y={t1} float="float-a" className="top-[16%] -right-4 md:-right-14">
              <span className="size-2 rounded-full bg-ink" /> 172 cm · 54 kg
            </FloatTag>
            <FloatTag y={t2} float="float-b" className="top-[46%] -left-6 md:-left-24">
              <span className="size-2 rounded-full bg-ink" /> Fingertips feel 2 g
            </FloatTag>
            <FloatTag y={t3} float="float-c" className="bottom-[9%] -right-3 md:-right-16">
              <span className="size-2 rounded-full bg-ink" /> Walks at 1.5 m/s
            </FloatTag>
          </div>
        </motion.div>
      </Wrap>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-6 z-10 hidden items-center gap-3 text-sm font-medium md:flex md:left-12">
        <span className="relative h-12 w-7 rounded-full border border-ink/30">
          <motion.span
            className="absolute top-2 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-ink"
            animate={{ y: [0, 22, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          />
        </span>
        Scroll to unbox it
      </div>
    </section>
  );
}

/* ================================================================ MARQUEE */
function Row({
  items,
  reverse,
  dur,
  big,
}: {
  items: string[];
  reverse?: boolean;
  dur: number;
  big?: boolean;
}) {
  const list = [...items, ...items];
  const thumbs = [img.hand, img.head, img.joint];
  return (
    <div className="marquee overflow-hidden py-2">
      <div className={cx("marquee-track", reverse && "reverse")} style={{ ["--dur" as string]: `${dur}s` }}>
        {list.map((t, i) => {
          const k = i % items.length;
          const solid = k % 3 === 0;
          return (
            <span
              key={i}
              className={cx(
                "mr-3 inline-flex items-center gap-4 rounded-full font-display font-medium tracking-tight md:mr-5",
                big ? "h-16 px-8 text-3xl md:h-24 md:px-12 md:text-6xl" : "h-12 px-6 text-xl md:h-16 md:px-9 md:text-3xl",
                solid ? "bg-ink text-paper" : "border border-ink/25 text-ink"
              )}
            >
              {k % 4 === 1 && (
                <span
                  className={cx("overflow-hidden rounded-full", big ? "size-8 md:size-14" : "size-6 md:size-10")}
                >
                  <img src={thumbs[k % 3]} alt="" className="size-full object-cover" />
                </span>
              )}
              {t}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section className="grain relative overflow-hidden bg-paper py-10 md:py-20" aria-label="What it does">
      <Row items={TASKS_A} dur={70} big />
      <div className="h-3 md:h-5" />
      <Row items={TASKS_B} dur={80} reverse />
    </section>
  );
}

/* ================================================================ STATEMENT (words light up as you scroll) */
type Tok = string | { img: string };
const TOKENS: Tok[] = [
  ..."We are mechanical, electrical and AI engineers".split(" "),
  { img: img.stockTech },
  ..."at DYPOL LABS building humanoid robots for rooms made for people:".split(" "),
  { img: img.home },
  ..."kitchens, clinics, shops and stairwells.".split(" "),
  { img: img.hand },
  ..."Every joint, every line of code and every stitch of fabric is ours.".split(" "),
];

function Tok({ t, p, range }: { t: Tok; p: MotionValue<number>; range: [number, number] }) {
  const o = useTransform(p, range, [0.13, 1]);
  if (typeof t !== "string")
    return (
      <motion.span
        style={{ opacity: o }}
        className="mx-[0.12em] inline-block h-[0.78em] w-[1.5em] translate-y-[0.06em] overflow-hidden rounded-full align-middle"
      >
        <img src={t.img} alt="" className="size-full object-cover" />
      </motion.span>
    );
  return (
    <>
      <motion.span style={{ opacity: o }} className="inline-block">
        {t}
      </motion.span>{" "}
    </>
  );
}

export function Statement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.82", "end 0.5"] });
  const n = TOKENS.length;
  return (
    <section className="grain relative bg-paper pt-16 pb-32 md:pt-28 md:pb-52">
      <Wrap>
        <div ref={ref}>
          <p className="font-display text-[clamp(2rem,5.4vw,5.6rem)] leading-[1.08] font-semibold tracking-[-0.035em]">
            {TOKENS.map((t, i) => (
              <Tok key={i} t={t} p={p} range={[i / n, Math.min(1, (i + 3) / n)]} />
            ))}
          </p>
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Pill to="/company">Meet the team</Pill>
          <Pill to="/research" variant="outline">
            Read our research
          </Pill>
        </div>
      </Wrap>
    </section>
  );
}

/* ================================================================ PORTAL (circle opens to a home) */
export function Portal() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(p, [0.02, 0.52], ["circle(5% at 50% 50%)", "circle(102% at 50% 50%)"]);
  const imgScale = useTransform(p, [0, 0.6], [1.5, 1.02]);
  const headO = useTransform(p, [0, 0.18], [1, 0]);
  const headL = useTransform(p, [0, 0.2], [0, -160]);
  const headR = useTransform(p, [0, 0.2], [0, 160]);
  const ringS1 = useTransform(p, [0, 0.5], [1, 6]);
  const ringS2 = useTransform(p, [0, 0.5], [1, 9]);
  const ringO = useTransform(p, [0, 0.4], [1, 0]);
  const s1 = useTransform(p, [0.42, 0.52], [0, 1]);
  const s2 = useTransform(p, [0.58, 0.68], [0, 1]);
  const s3 = useTransform(p, [0.74, 0.84], [0, 1]);
  const s1y = useTransform(p, [0.42, 0.52], [60, 0]);
  const s2y = useTransform(p, [0.58, 0.68], [60, 0]);
  const s3y = useTransform(p, [0.74, 0.84], [60, 0]);

  return (
    <div ref={ref} className="relative h-[330vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* title either side of the pinhole */}
        <motion.div
          style={{ opacity: headO }}
          className="absolute inset-0 flex flex-col items-center justify-between px-[5vw] py-[24vh] font-display text-[clamp(3.4rem,11vw,12rem)] leading-none font-semibold tracking-[-0.05em] md:flex-row md:py-0"
        >
          <motion.span style={{ x: headL }}>Open</motion.span>
          <motion.span style={{ x: headR }}>the door.</motion.span>
        </motion.div>

        {/* rings that radiate from the pinhole */}
        <motion.div
          style={{ scale: ringS1, opacity: ringO }}
          className="absolute top-1/2 left-1/2 size-[18vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/30"
        />
        <motion.div
          style={{ scale: ringS2, opacity: ringO }}
          className="absolute top-1/2 left-1/2 size-[18vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/15"
        />

        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <motion.img
            src={img.home}
            alt="DBIT-01 folding a towel in a bright living room"
            style={{ scale: imgScale }}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/30" />

          <div className="absolute inset-x-0 bottom-0 px-[6vw] pb-[9vh]">
            <div className="font-display text-[clamp(2.2rem,6vw,6.4rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
              <motion.div style={{ opacity: s1, y: s1y }}>Laundry, folded.</motion.div>
              <motion.div style={{ opacity: s2, y: s2y }}>Dishes, done.</motion.div>
              <motion.div style={{ opacity: s3, y: s3y }} className="text-paper/70">
                A glass of water at 3 a.m.
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ================================================================ NUMBERS (floating bubbles) */
const TONES: Record<string, string> = {
  ink: "bg-ink text-paper grain-l",
  graphite: "bg-graphite text-paper grain-l",
  cloud: "bg-cloud text-ink grain",
  line: "border border-ink/20 bg-snow text-ink grain",
};

function Bubble({ b, i }: { b: (typeof BUBBLES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const speeds = [1.4, 0.5, 1.1, 0.3, 1.3, 0.8, 1.0, 0.6];
  const y = useTransform(p, [0, 1], [90 * speeds[i], -90 * speeds[i]]);
  return (
    <motion.div
      ref={ref}
      style={{
        y,
        width: `min(${b.size}px, 42vw)`,
        height: `min(${b.size}px, 42vw)`,
        marginTop: i % 3 === 1 ? 70 : i % 3 === 2 ? 20 : 0,
      }}
      whileHover={{ scale: 1.06 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={cx("relative flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-full p-4 text-center", TONES[b.tone])}
    >
      <div className="font-display leading-none font-semibold tracking-[-0.05em]" style={{ fontSize: `min(${b.size * 0.3}px, 11vw)` }}>
        <CountUp to={b.value} decimals={b.decimals ?? 0} />
        <span className="ml-1 text-[0.38em] font-medium tracking-normal opacity-70">{b.unit}</span>
      </div>
      <div className="mt-2 max-w-[78%] text-[11px] leading-snug opacity-70 md:text-[13px]">{b.label}</div>
    </motion.div>
  );
}

export function Numbers() {
  return (
    <div className="relative overflow-hidden pt-28 pb-36 md:pt-44 md:pb-56">
      <Wrap>
        <div className="grid items-end gap-10 md:grid-cols-12">
          <H2 className="md:col-span-7">
            <Words text="DBIT-01, measured." />
          </H2>
          <p className="max-w-md text-lg leading-relaxed text-steel md:col-span-5 md:justify-self-end">
            Target figures for the development platform. We'd rather publish honest numbers we are still earning than
            polished ones we can't back up.
          </p>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-x-4 gap-y-6 md:gap-x-10">
          {BUBBLES.map((b, i) => (
            <Bubble key={b.label} b={b} i={i} />
          ))}
        </div>
      </Wrap>
    </div>
  );
}
