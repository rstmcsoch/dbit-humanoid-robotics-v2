import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { img } from "../assets";
import { cx, DypolLockup, Mark, Wrap } from "../lib/ui";

const ITEMS = [
  { big: "2×", small: "hot-swap batteries", angle: -148, at: 0.6 },
  { big: "1", small: "wireless dock, step on to charge", angle: -34, at: 0.68 },
  { big: "2", small: "washable soft-goods sets", angle: 36, at: 0.76 },
  { big: "1", small: "field kit with torque key and setup card", angle: 146, at: 0.84 },
];

const CAPTIONS = [
  "Packed by hand at DYPOL LABS. Scroll to break the seal.",
  "Lift the lid.",
  "Stand it up. DBIT-01 wakes on its own.",
  "Everything else that ships in the box.",
];

function Badge({ it, p }: { it: (typeof ITEMS)[number]; p: MotionValue<number> }) {
  const s = useTransform(p, [it.at, it.at + 0.07], [0, 1]);
  const r = useTransform(p, [it.at, it.at + 0.07], [-40, 0]);
  const rad = (it.angle * Math.PI) / 180;
  const cx_ = Math.cos(rad).toFixed(4);
  const cy_ = Math.sin(rad).toFixed(4);
  return (
    <motion.div
      style={{
        scale: s,
        rotate: r,
        left: `calc(50% + (${cx_} * var(--R)) * 100%)`,
        top: `calc(50% + (${cy_} * var(--R)) * 100%)`,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2"
    >
      <div className="grain grid size-[clamp(92px,12vw,150px)] place-items-center rounded-full bg-paper p-3 text-center text-ink shadow-[0_20px_50px_rgba(0,0,0,.45)]">
        <div>
          <div className="font-display text-[clamp(1.4rem,2.6vw,2.4rem)] leading-none font-semibold tracking-tight">
            {it.big}
          </div>
          <div className="mt-1 text-[10px] leading-tight text-steel md:text-xs">{it.small}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function Unboxing() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [phase, setPhase] = useState(0);

  useMotionValueEvent(p, "change", (v) => {
    setPhase(v < 0.12 ? 0 : v < 0.36 ? 1 : v < 0.6 ? 2 : 3);
  });

  /* the box settles in, the lid lifts toward the viewer and dissolves */
  const crateScale = useTransform(p, [0, 0.1], [0.82, 1]);
  const lidScale = useTransform(p, [0.12, 0.36], [1, 1.9]);
  const lidY = useTransform(p, [0.12, 0.36], ["0%", "-30%"]);
  const lidRot = useTransform(p, [0.12, 0.36], [0, -16]);
  const lidO = useTransform(p, [0.12, 0.34], [1, 0]);
  const lidShadow = useTransform(p, [0.08, 0.2], [0, 1]);

  /* robot rises from inside */
  const robotY = useTransform(p, [0.3, 0.6], ["62%", "0%"]);
  const robotScale = useTransform(p, [0.3, 0.6], [1.12, 1]);
  const windowO = useTransform(p, [0.26, 0.36], [0, 1]);
  const ringGlow = useTransform(p, [0.5, 0.62], [0, 1]);
  const bar = useTransform(p, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative h-[520vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {/* headline + live caption */}
        <Wrap className="pointer-events-none absolute top-[11vh] left-1/2 z-20 -translate-x-1/2">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[clamp(2.6rem,6.4vw,6.4rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
              Open the box.
            </h2>
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-xs text-base text-paper/70 md:text-right md:text-lg"
            >
              {CAPTIONS[phase]}
            </motion.p>
          </div>
        </Wrap>

        {/* the crate: a drum, lid, robot window, and items orbiting it */}
        <motion.div
          style={{ scale: crateScale, width: "min(66vh, 86vw)", height: "min(66vh, 86vw)" }}
          className="crate-items relative mt-[9vh]"
        >
          {/* base */}
          <div className="grain-l absolute inset-0 rounded-full bg-graphite shadow-[0_40px_120px_rgba(0,0,0,.6)]">
            <div className="absolute inset-[5%] rounded-full border border-paper/10" />
            <div className="absolute inset-[11%] rounded-full bg-coal" />
            <motion.div
              style={{ opacity: ringGlow }}
              className="absolute inset-[11%] rounded-full shadow-[0_0_0_2px_rgba(240,241,242,.5),0_0_70px_rgba(240,241,242,.25)]"
            />
          </div>

          {/* robot window */}
          <motion.div
            style={{ opacity: windowO }}
            className="absolute top-1/2 left-1/2 h-[92%] w-[46%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-mist"
          >
            <motion.img
              src={img.hero}
              alt="DBIT-01 rising out of its box"
              style={{ y: robotY, scale: robotScale }}
              className="size-full origin-bottom object-cover object-top"
            />
          </motion.div>

          {/* lid */}
          <motion.div
            style={{ scale: lidScale, y: lidY, rotate: lidRot, opacity: lidO }}
            className="grain absolute inset-0 rounded-full bg-mist text-ink"
          >
            <motion.div
              style={{ opacity: lidShadow }}
              className="absolute inset-0 rounded-full shadow-[inset_0_-30px_80px_rgba(12,13,14,.25)]"
            />
            <div className="absolute inset-[5%] rounded-full border border-ink/20" />
            <div className="absolute inset-[9%] rounded-full border border-dashed border-ink/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
              <Mark className="size-[11%]" />
              <div className="font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-none font-bold tracking-[-0.06em]">
                DBIT-01
              </div>
              <div className="flex gap-2 text-[11px] font-semibold md:text-sm">
                <span className="rounded-full border border-ink/30 px-4 py-1.5">This side up</span>
                <span className="rounded-full bg-ink px-4 py-1.5 text-paper">Handle with care</span>
              </div>
              <div className="mt-2 text-xs text-steel md:text-sm">
                Packed by <DypolLockup className="mx-1 text-ink" />
              </div>
            </div>
          </motion.div>

          {/* contents */}
          {ITEMS.map((it) => (
            <Badge key={it.small} it={it} p={p} />
          ))}
        </motion.div>

        {/* progress pill */}
        <div className="absolute bottom-[6vh] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-paper/20 px-5 py-2.5 text-xs text-paper/70 md:text-sm">
          {["Sealed", "Lid off", "Standing", "Contents"].map((l, i) => (
            <span key={l} className={cx("flex items-center gap-2 transition-colors", phase >= i ? "text-paper" : "")}>
              <span className={cx("size-2 rounded-full transition-all", phase >= i ? "scale-125 bg-paper" : "bg-paper/25")} />
              <span className="hidden sm:inline">{l}</span>
            </span>
          ))}
          <span className="relative ml-1 h-1 w-14 overflow-hidden rounded-full bg-paper/15 md:w-24">
            <motion.span style={{ scaleX: bar }} className="absolute inset-0 origin-left rounded-full bg-paper" />
          </span>
        </div>
      </div>
    </div>
  );
}
