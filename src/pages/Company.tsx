import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { img } from "../assets";
import { PHASES, PRINCIPLES } from "../data";
import { cx, Dome, DypolLockup, H2, Mark, Pill, Wrap, Words } from "../lib/ui";
import { Faq, FooterBody, LabStory, Waitlist } from "../sections/Close";
import { PageHero } from "./shared";

/* ---------- DYPOL LABS: two overlapping circles, the same shape as its mark */
function Parent() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xl = useTransform(p, [0.1, 0.5], [-160, 0]);
  const xr = useTransform(p, [0.1, 0.5], [160, 0]);
  const rl = useTransform(p, [0.1, 0.5], [-40, 0]);
  const rr = useTransform(p, [0.1, 0.5], [40, 0]);

  return (
    <div ref={ref} className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-center gap-20 lg:grid-cols-12">
          <div className="relative mx-auto aspect-[1.6/1] w-[min(90vw,640px)] lg:col-span-6">
            <motion.div
              style={{ x: xl, rotate: rl }}
              className="absolute top-0 left-0 grid h-full aspect-square place-items-center rounded-full border-2 border-paper/70"
            >
              <div className="-translate-x-[12%] text-center">
                <DypolLockup className="text-2xl text-paper md:text-3xl" />
                <div className="mt-2 text-xs text-paper/55 md:text-sm">the lab</div>
              </div>
            </motion.div>
            <motion.div
              style={{ x: xr, rotate: rr }}
              className="grain absolute top-0 right-0 grid h-full aspect-square place-items-center rounded-full bg-paper text-ink"
            >
              <div className="translate-x-[12%] text-center">
                <div className="flex items-center justify-center gap-2">
                  <Mark className="size-7 md:size-9" />
                  <span className="font-display text-3xl font-bold tracking-tight md:text-5xl">DBIT</span>
                </div>
                <div className="mt-2 text-xs text-steel md:text-sm">the robot</div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <H2>
              <Words text="A robotics company inside a lab that builds things." />
            </H2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/65">
              DBIT grew out of DYPOL LABS, and everything we ship carries its credit. DYPOL LABS provides the benches,
              the machine shop and the engineers. DBIT provides the focus: one humanoid, built properly, for the daily
              work that people would rather hand over.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Machine shop", "Electronics lab", "Controls and AI", "Test stairs", "Field service"].map((t) => (
                <span key={t} className="rounded-full border border-paper/25 px-5 py-2 text-[15px]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ---------- Roadmap line that draws itself */
const STATUS = ["Done", "Now", "Next", "Later"];

function Roadmap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <H2 className="max-w-4xl">
          <Words text="Where we are, and where we're going." />
        </H2>

        <div ref={ref} className="relative mt-24">
          <div className="absolute top-0 left-7 h-full w-[3px] -translate-x-1/2 rounded-full bg-ink/10 md:left-1/2">
            <motion.div style={{ scaleY: p }} className="h-full w-full origin-top rounded-full bg-ink" />
          </div>

          {PHASES.map((ph, i) => {
            const right = i % 2 === 1;
            return (
              <div key={ph.name} className="relative mb-14 pl-20 last:mb-0 md:mb-24 md:grid md:grid-cols-2 md:gap-28 md:pl-0">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ type: "spring", stiffness: 200, damping: 14 }}
                  className="absolute top-2 left-7 grid size-14 -translate-x-1/2 place-items-center rounded-full bg-ink font-display text-xl font-semibold text-paper md:left-1/2"
                >
                  {i + 1}
                </motion.div>
                <motion.div
                  initial={{ x: right ? 80 : -80, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                  transition={{ duration: 0.9, ease: [0.2, 0.8, 0.1, 1] }}
                  className={cx(
                    "rounded-[64px] border border-ink/15 bg-snow px-9 py-9 md:rounded-[88px] md:px-14 md:py-12",
                    right ? "md:col-start-2" : "md:col-start-1 md:text-right"
                  )}
                >
                  <span
                    className={cx(
                      "inline-block rounded-full px-4 py-1 text-sm font-medium",
                      i === 1 ? "bg-ink text-paper" : "border border-ink/25"
                    )}
                  >
                    {STATUS[i]}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">{ph.name}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-steel">{ph.text}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Wrap>
    </div>
  );
}

/* ---------- Principles as overlapping circles */
const TONES = [
  "bg-paper text-ink grain",
  "border border-paper/40 text-paper",
  "bg-graphite text-paper grain-l",
  "bg-cloud text-ink grain",
];

function Principles() {
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="grid items-end gap-8 md:grid-cols-12">
          <H2 className="md:col-span-8">
            <Words text="How we decide." />
          </H2>
          <p className="max-w-sm text-lg leading-relaxed text-paper/65 md:col-span-4 md:justify-self-end">
            Four rules that settle most arguments in the lab.
          </p>
        </div>
        <div className="mt-20 flex flex-wrap justify-center gap-4 lg:flex-nowrap lg:gap-0 lg:-space-x-12">
          {PRINCIPLES.map((pr, i) => (
            <motion.div
              key={pr.name}
              initial={{ y: 120, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              whileHover={{ y: -18, scale: 1.04 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.08 }}
              className={cx(
                "relative grid aspect-square w-[min(72vw,300px)] shrink-0 place-items-center overflow-hidden rounded-full p-12 text-center hover:z-10 lg:w-[22vw] lg:max-w-[340px]",
                TONES[i]
              )}
            >
              <div>
                <h3 className="font-display text-2xl leading-tight font-semibold tracking-tight lg:text-[1.7vw] xl:text-3xl">
                  {pr.name}
                </h3>
                <p className="mt-3 text-sm leading-snug opacity-75 xl:text-base">{pr.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Wrap>
    </div>
  );
}

export default function Company() {
  return (
    <>
      <PageHero
        tag="DBIT · a DYPOL LABS company"
        lines={["A lab that", "builds robots."]}
        lead="DBIT designs, researches and builds humanoid robots so that people can hand over the daily work. We are mechanical, electrical, controls and AI engineers, and we are part of DYPOL LABS."
        main={img.hero}
        mainPos="50% 18%"
        sub1={img.lab}
        sub2={img.hand}
      >
        <Pill scroll="waitlist" size="lg">
          Talk to the team
        </Pill>
        <Pill to="/research" size="lg" variant="outline">
          Read our research
        </Pill>
      </PageHero>

      <Dome from="paper" to="ink">
        <Parent />
      </Dome>
      <Dome from="ink" to="paper">
        <Roadmap />
      </Dome>
      <Dome from="paper" to="ink">
        <Principles />
      </Dome>
      <Dome from="ink" to="paper">
        <LabStory />
      </Dome>
      <Dome from="paper" to="ink" id="waitlist">
        <Waitlist
          title="Talk to the team."
          lead="Press, partners, pilots or just curious? Leave a note and one of the DBIT engineers at DYPOL LABS will answer."
        />
      </Dome>
      <Dome from="ink" to="paper">
        <Faq />
      </Dome>
      <Dome from="paper" to="ink">
        <FooterBody />
      </Dome>
    </>
  );
}
