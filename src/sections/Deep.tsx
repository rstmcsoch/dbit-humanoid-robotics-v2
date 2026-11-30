import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { APPS, METRICS, ORBITS, RIVALS, STAGES } from "../data";
import { cx, H2, Mark, Pill, Wrap, Words } from "../lib/ui";

/* ================================================================ MANAS: orbiting rings */
const RING_SIZE = [40, 70, 100];
const RING_DUR = [34, 52, 74];

export function Orbit() {
  const [active, setActive] = useState("plan");
  const cur = ORBITS.find((o) => o.id === active)!;

  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <H2>
              <Words text="Meet Manas, the mind in the machine." />
            </H2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-paper/65">
              Manas is the embodied model that drives DBIT-01. It runs on the robot itself, learns chores from a few
              demonstrations and explains what it is about to do before it does it.
            </p>

            <div className="mt-10 flex gap-2">
              {ORBITS.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setActive(o.id)}
                  className={cx(
                    "relative rounded-full border px-6 py-2.5 text-[15px] font-medium transition-colors duration-500",
                    active === o.id ? "border-paper text-ink" : "border-paper/25 text-paper hover:border-paper/60"
                  )}
                >
                  {active === o.id && (
                    <motion.span
                      layoutId="orbit-pill"
                      className="absolute inset-0 rounded-full bg-paper"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{o.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-8 min-h-[7.5rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={cur.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="max-w-md text-xl leading-relaxed"
                >
                  {cur.text}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative mx-auto aspect-square w-[min(90vw,640px)]">
              {ORBITS.map((o, k) => {
                const on = o.id === active;
                return (
                  <div
                    key={o.id}
                    className={cx(
                      "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-700",
                      on ? "border-paper/70" : "border-paper/15"
                    )}
                    style={{
                      width: `${RING_SIZE[k]}%`,
                      height: `${RING_SIZE[k]}%`,
                      animation: `spin ${RING_DUR[k]}s linear infinite ${k % 2 ? "reverse" : ""}`,
                    }}
                  >
                    {o.nodes.map((n, j) => {
                      const a = ((j * 120 + k * 47) * Math.PI) / 180;
                      return (
                        <div
                          key={n}
                          className="absolute -translate-x-1/2 -translate-y-1/2"
                          style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                        >
                          <div style={{ animation: `spin ${RING_DUR[k]}s linear infinite ${k % 2 ? "" : "reverse"}` }}>
                            <button
                              onClick={() => setActive(o.id)}
                              className={cx(
                                "rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-500 md:px-5 md:py-2 md:text-sm",
                                on ? "scale-110 bg-paper text-ink" : "bg-graphite text-paper/70"
                              )}
                            >
                              {n}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}

              <div className="absolute top-1/2 left-1/2 grid size-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink">
                <span className="pulse-ring absolute inset-0 text-paper" />
                <div className="text-center">
                  <Mark className="mx-auto size-6 md:size-9" />
                  <div className="mt-1 font-display text-lg font-bold tracking-tight md:text-2xl">Manas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ================================================================ COMPARE: pill bars re-sort on every metric */
type MKey = (typeof METRICS)[number]["key"];

export function Compare() {
  const [m, setM] = useState<MKey>("weight");
  const metric = METRICS.find((x) => x.key === m)!;
  const rows = [...RIVALS].sort((a, b) => {
    const av = a[m];
    const bv = b[m];
    if (av == null) return 1;
    if (bv == null) return -1;
    return m === "weight" ? av - bv : bv - av;
  });
  const max = Math.max(...RIVALS.map((r) => r[m] ?? 0));

  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <H2 className="md:col-span-8">
            <Words text="The field, side by side." />
          </H2>
          <p className="max-w-sm text-lg leading-relaxed text-steel md:col-span-4 md:justify-self-end">
            We studied every serious humanoid before drawing ours. These are their published numbers next to our targets.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          {METRICS.map((x) => (
            <button
              key={x.key}
              onClick={() => setM(x.key)}
              className={cx(
                "relative rounded-full border px-6 py-2.5 text-[15px] font-medium transition-colors duration-500",
                m === x.key ? "border-ink text-paper" : "border-ink/20 hover:border-ink/60"
              )}
            >
              {m === x.key && (
                <motion.span
                  layoutId="cmp-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{x.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2.5">
          {rows.map((r) => {
            const v = r[m];
            const pct = v == null ? 0 : Math.max(6, (v / max) * 100);
            return (
              <motion.div
                layout
                key={r.name}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className={cx(
                  "flex items-center gap-3 rounded-full border p-2 pr-5 md:gap-6",
                  r.me ? "border-ink bg-snow" : "border-ink/10"
                )}
              >
                <div
                  className={cx(
                    "flex h-12 w-[7.5rem] shrink-0 flex-col items-center justify-center rounded-full leading-tight md:h-14 md:w-60 md:items-start md:px-6",
                    r.me ? "bg-ink text-paper" : "bg-cloud text-ink"
                  )}
                >
                  <span className="font-display text-[15px] font-semibold md:text-lg">{r.name}</span>
                  <span className="hidden text-xs opacity-60 md:block">{r.maker}</span>
                </div>

                <div className="relative h-10 flex-1 overflow-hidden rounded-full bg-cloud/70 md:h-12">
                  {v == null ? (
                    <div className="absolute inset-0 flex items-center justify-center rounded-full border border-dashed border-ink/20 text-xs text-ash">
                      not published
                    </div>
                  ) : (
                    <motion.div
                      className={cx("h-full rounded-full", r.me ? "bg-ink" : "bg-steel/80")}
                      initial={false}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.9, ease: [0.3, 0.7, 0.2, 1] }}
                    />
                  )}
                </div>

                <div className="w-16 shrink-0 text-right font-display text-xl font-semibold tabular-nums md:w-24 md:text-3xl">
                  {v == null ? "n/p" : v}
                  {v != null && <span className="ml-1 text-xs font-medium text-ash md:text-sm">{metric.unit}</span>}
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-ash">
          {metric.note} Figures come from maker spec sheets and 2026 industry reports; n/p means the maker hasn't
          published it. DBIT-01 values are design targets for the development platform and will move as we test.
        </p>
      </Wrap>
    </div>
  );
}

/* ================================================================ STAGES: stacked stadium cards */
const CARD_STYLE = [
  "bg-cloud text-ink",
  "bg-mist text-ink",
  "bg-graphite text-paper",
  "bg-ink text-paper ring-1 ring-paper/10",
];

function StackCard({
  s,
  i,
  n,
  p,
}: {
  s: (typeof STAGES)[number];
  i: number;
  n: number;
  p: MotionValue<number>;
}) {
  const scale = useTransform(p, [i / n, 1], [1, 1 - (n - 1 - i) * 0.04]);
  const dark = i >= 2;
  return (
    <div
      className="mb-6 md:sticky md:mb-[16vh]"
      style={{ top: `calc(11vh + ${i * 26}px)` }}
    >
      <motion.div
        style={{ scale, transformOrigin: "50% 0%" }}
        className={cx(
          "grain relative flex flex-col gap-8 overflow-hidden p-6 max-md:rounded-[2.5rem] md:h-[60vh] md:min-h-[440px] md:flex-row md:items-center md:gap-12 md:rounded-full md:p-5 md:pr-16",
          dark && "grain-l",
          CARD_STYLE[i]
        )}
      >
        <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-full md:h-full md:w-auto">
          <img src={s.img} alt={s.name} className="size-full object-cover" style={{ filter: "grayscale(.15)" }} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span
              className={cx(
                "grid size-10 place-items-center rounded-full font-display text-lg font-semibold",
                dark ? "bg-paper text-ink" : "bg-ink text-paper"
              )}
            >
              {s.n}
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight">{s.name}</span>
          </div>
          <h3 className="mt-5 font-display text-3xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl">
            {s.title}
          </h3>
          <p className={cx("mt-5 max-w-lg text-base leading-relaxed md:text-lg", dark ? "text-paper/65" : "text-steel")}>
            {s.text}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 md:max-w-[11rem] md:flex-col md:items-start">
          {s.tags.map((t) => (
            <span
              key={t}
              className={cx("rounded-full border px-4 py-1.5 text-sm", dark ? "border-paper/25" : "border-ink/25")}
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Stages() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="mb-16 grid gap-8 md:grid-cols-12 md:items-end">
          <H2 className="md:col-span-8">
            <Words text="How a robot gets built." />
          </H2>
          <p className="max-w-sm text-lg leading-relaxed text-steel md:col-span-4 md:justify-self-end">
            Four stages, one team, all under one roof at DYPOL LABS. Nothing is thrown over a wall.
          </p>
        </div>
        <div ref={ref}>
          {STAGES.map((s, i) => (
            <StackCard key={s.name} s={s} i={i} n={STAGES.length} p={p} />
          ))}
        </div>
      </Wrap>
    </div>
  );
}

/* ================================================================ APPLICATIONS: tall pills that open */
export function Apps() {
  const [a, setA] = useState(0);
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <H2 className="md:col-span-8">
            <Words text="Wherever the work is." />
          </H2>
          <p className="max-w-sm text-lg leading-relaxed text-paper/65 md:col-span-4 md:justify-self-end">
            Hover or tap a pill. Same robot, same hands, four very different days.
          </p>
        </div>

        <div className="mt-14 flex flex-col gap-3 md:h-[76vh] md:min-h-[540px] md:flex-row md:gap-4">
          {APPS.map((x, i) => {
            const on = i === a;
            return (
              <button
                key={x.name}
                onClick={() => setA(i)}
                onMouseEnter={() => setA(i)}
                data-cursor={on ? undefined : "Open"}
                className={cx(
                  "grain-l relative overflow-hidden rounded-[44px] bg-graphite text-left transition-[flex-grow,height] duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)] md:h-auto md:min-w-0 md:basis-0 md:rounded-full",
                  on ? "h-[480px] md:grow-[5]" : "h-[88px] md:grow-[1]"
                )}
              >
                <img
                  src={x.img}
                  alt={x.name}
                  className={cx(
                    "absolute inset-0 size-full object-cover transition-all duration-[1100ms]",
                    on ? "scale-100 grayscale-0" : "scale-125 grayscale"
                  )}
                />
                <div
                  className={cx(
                    "absolute inset-0 transition-opacity duration-700",
                    on ? "bg-gradient-to-t from-ink/85 via-ink/20 to-ink/10 opacity-100" : "bg-ink/55 opacity-100"
                  )}
                />

                {/* collapsed label */}
                <div
                  className={cx(
                    "absolute inset-0 flex items-center justify-start px-8 transition-opacity duration-500 md:justify-center md:px-0",
                    on ? "opacity-0" : "opacity-100 delay-300"
                  )}
                >
                  <span className="font-display text-2xl font-semibold tracking-tight md:text-4xl md:[writing-mode:vertical-rl] md:rotate-180">
                    {x.name}
                  </span>
                </div>

                {/* open content */}
                <div
                  className={cx(
                    "absolute inset-x-7 bottom-9 transition-all duration-700 md:inset-x-[13%] md:bottom-[15%]",
                    on ? "translate-y-0 opacity-100 delay-500" : "pointer-events-none translate-y-8 opacity-0"
                  )}
                >
                  <div className="font-display text-5xl leading-none font-semibold tracking-[-0.045em] md:text-7xl">
                    {x.name}
                  </div>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-paper/80 md:text-lg">{x.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {x.tasks.map((t) => (
                      <span key={t} className="rounded-full border border-paper/40 px-4 py-1.5 text-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-12">
          <Pill to="/robot" variant="paper">
            See what DBIT-01 can do
          </Pill>
        </div>
      </Wrap>
    </div>
  );
}
