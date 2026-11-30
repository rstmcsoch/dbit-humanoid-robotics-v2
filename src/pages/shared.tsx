import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReady } from "../lib/ready";
import { CircularText, cx, H2, Mark, Pill, Tag, Wrap, Words } from "../lib/ui";

function Line({ children, delay, ready }: { children: ReactNode; delay: number; ready: boolean }) {
  return (
    <span className="-my-[0.1em] block overflow-hidden py-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "112%" }}
        animate={{ y: ready ? 0 : "112%" }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.1, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Hero used by the inner pages: big title, a main circle and two satellites */
export function PageHero({
  tag,
  lines,
  lead,
  main,
  mainPos = "50% 40%",
  sub1,
  sub2,
  children,
}: {
  tag: string;
  lines: string[];
  lead: string;
  main: string;
  mainPos?: string;
  sub1: string;
  sub2: string;
  children?: ReactNode;
}) {
  const ready = useReady();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yMain = useTransform(p, [0, 1], [0, -70]);
  const yImg = useTransform(p, [0, 1], ["0%", "14%"]);
  const scaleImg = useTransform(p, [0, 1], [1.05, 1.3]);
  const y1 = useTransform(p, [0, 1], [0, -170]);
  const y2 = useTransform(p, [0, 1], [0, 60]);
  const yText = useTransform(p, [0, 1], [0, 90]);

  return (
    <section ref={ref} className="grain relative overflow-clip bg-paper pt-36 pb-28 md:pt-44 md:pb-40">
      <Wrap className="grid items-center gap-16 lg:grid-cols-12">
        <motion.div style={{ y: yText }} className="lg:col-span-7">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={ready ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9 }}>
            <Tag>{tag}</Tag>
          </motion.div>
          <h1 className="mt-8 font-display text-[clamp(2.3rem,6.2vw,6rem)] leading-[0.92] font-semibold tracking-[-0.055em]">
            {lines.map((l, i) => (
              <Line key={l} ready={ready} delay={0.1 + i * 0.14}>
                {l}
              </Line>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-9 max-w-xl text-lg leading-relaxed text-steel md:text-xl"
          >
            {lead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {children}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yMain }}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={ready ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.2, 0.8, 0.1, 1], delay: 0.25 }}
          className="relative mx-auto aspect-square w-[min(80vw,520px)] lg:col-span-5 lg:ml-auto"
        >
          <div className="spin-slower absolute -inset-6 rounded-full border border-dashed border-ink/25">
            <span className="absolute top-0 left-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
          </div>
          <div className="grain-l absolute inset-0 overflow-hidden rounded-full bg-graphite">
            <motion.img
              src={main}
              alt=""
              style={{ y: yImg, scale: scaleImg, objectPosition: mainPos }}
              className="size-full object-cover"
            />
          </div>
          <motion.div style={{ y: y1 }} className="absolute -top-4 -left-6 aspect-square w-[34%] md:-left-12">
            <div className="float-a grain-l size-full overflow-hidden rounded-full border-[7px] border-paper bg-graphite">
              <img src={sub1} alt="" className="size-full object-cover" />
            </div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -right-4 -bottom-8 aspect-square w-[38%] md:-right-10">
            <div className="float-b grain-l size-full overflow-hidden rounded-full border-[7px] border-paper bg-graphite">
              <img src={sub2} alt="" className="size-full object-cover" />
            </div>
          </motion.div>
          <div className="absolute bottom-[6%] left-[2%] grid size-[120px] place-items-center rounded-full bg-ink text-paper md:size-[140px]">
            <CircularText
              text="DBIT · A DYPOL LABS COMPANY · HUMANOID ROBOTICS · "
              size={140}
              className="spin-slow absolute inset-0 size-full p-1.5"
            />
            <Mark className="size-8" />
          </div>
        </motion.div>
      </Wrap>
    </section>
  );
}

const SPECS: [string, string][] = [
  ["Height", "172 cm"],
  ["Weight", "54 kg, battery included"],
  ["Degrees of freedom", "62: 30 in the body, 16 per hand"],
  ["Payload", "20 kg sustained carry"],
  ["Runtime", "7 h per charge"],
  ["Battery", "Torso pack, hot-swap in 90 s"],
  ["Charging", "2 kW wireless dock, coils in the feet"],
  ["Walking speed", "1.5 m/s, stairs with a load"],
  ["Hands", "Tendon driven, 2 g touch, palm camera"],
  ["Perception", "8 cameras, 4-mic array, joint torque"],
  ["Compute", "On-robot inference, safety checked locally"],
  ["Covering", "Washable fabric over every pinch point"],
];

export function SpecSheet() {
  return (
    <Wrap className="py-28 md:py-44">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <H2>
              <Words text="The spec sheet." />
            </H2>
            <p className="mt-6 max-w-xs text-lg leading-relaxed text-paper/65">
              Design targets for the DBIT-01 development platform. We'll update them as the robot teaches us.
            </p>
            <div className="mt-8">
              <Pill scroll="waitlist" variant="paper">
                Reserve a unit
              </Pill>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 lg:col-span-8">
          {SPECS.map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ x: 70, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ duration: 0.8, ease: [0.2, 0.8, 0.1, 1], delay: (i % 3) * 0.05 }}
              className={cx(
                "group relative flex items-center justify-between gap-6 overflow-hidden rounded-full border border-paper/15 px-7 py-4 md:px-10 md:py-5"
              )}
            >
              <span className="absolute bottom-0 left-1/2 aspect-square w-full -translate-x-1/2 translate-y-1/2 scale-0 rounded-full bg-paper transition-transform duration-[650ms] ease-[cubic-bezier(.3,.7,.2,1)] group-hover:scale-[2.4]" />
              <span className="relative text-paper/60 transition-colors duration-500 group-hover:text-ink/60">{k}</span>
              <span className="relative text-right font-display text-lg font-semibold tracking-tight transition-colors duration-500 group-hover:text-ink md:text-2xl">
                {v}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </Wrap>
  );
}
