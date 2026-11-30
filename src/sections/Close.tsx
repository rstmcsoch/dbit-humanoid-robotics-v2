import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { img } from "../assets";
import { FAQ, PROGRAMS, ROUTES } from "../data";
import { Link, scrollToId } from "../lib/nav";
import { CircularText, cx, DypolLockup, H2, Magnetic, Mark, Pill, Wrap, Words } from "../lib/ui";

/* ================================================================ LAB STORY */
const DISCIPLINES = [
  "Actuation",
  "Hands",
  "Perception",
  "Whole-body control",
  "Embodied AI",
  "Safety",
  "Manufacturing",
  "Field service",
];

export function LabStory() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(p, [0, 1], [70, -70]);
  const y2 = useTransform(p, [0, 1], [-30, 130]);
  const y3 = useTransform(p, [0, 1], [130, -60]);
  const rot = useTransform(p, [0, 1], [-8, 8]);

  return (
    <div ref={ref} className="overflow-hidden py-28 md:py-44">
      <Wrap>
        <div className="grid items-center gap-20 lg:grid-cols-12">
          <div className="relative mx-auto aspect-square w-[min(84vw,620px)] lg:col-span-6">
            <motion.div style={{ y: y1 }} className="grain-l absolute inset-0 overflow-hidden rounded-full bg-graphite">
              <img src={img.lab} alt="Two engineers calibrating a DBIT-01 hand in the lab" className="size-full object-cover" style={{ objectPosition: "50% 50%" }} />
            </motion.div>
            <motion.div
              style={{ y: y2, rotate: rot }}
              className="grain-l absolute -top-6 -left-4 aspect-square w-[32%] overflow-hidden rounded-full border-[8px] border-paper bg-graphite md:-left-10"
            >
              <img src={img.stockArm} alt="Robotic arm in a workshop" className="size-full object-cover" />
            </motion.div>
            <motion.div
              style={{ y: y3 }}
              className="grain-l absolute -right-4 -bottom-10 aspect-square w-[42%] overflow-hidden rounded-full border-[8px] border-paper bg-graphite md:-right-12"
            >
              <img src={img.stockTech} alt="Technician servicing robotic machinery" className="size-full object-cover" />
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <H2>
              <Words text="Engineers who still hold the screwdriver." />
            </H2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-steel">
              Mechanical, electrical, controls and AI engineers share one building at DYPOL LABS. The person who wrote
              the grasp planner sits three metres from the person who wound the motor, and they argue about it over
              lunch.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {DISCIPLINES.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-ink/20 px-5 py-2 text-[15px] transition-colors duration-300 hover:bg-ink hover:text-paper"
                >
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Pill to="/research">Explore the research</Pill>
              <Pill to="/company" variant="outline">
                About DYPOL LABS
              </Pill>
            </div>
          </div>
        </div>
      </Wrap>
    </div>
  );
}

/* ================================================================ PROGRAMS accordion */
const MATURITY: Record<string, number> = { Bench: 0.34, Prototype: 0.67, "Field testing": 1 };

function Donut({ v, on }: { v: number; on: boolean }) {
  const C = 2 * Math.PI * 11;
  return (
    <svg viewBox="0 0 28 28" className="size-7 -rotate-90">
      <circle cx="14" cy="14" r="11" fill="none" stroke="currentColor" strokeOpacity={on ? 0.25 : 0.15} strokeWidth="3" />
      <circle cx="14" cy="14" r="11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - v)} />
    </svg>
  );
}

export function ProgramList({ items = PROGRAMS }: { items?: typeof PROGRAMS }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col gap-3">
      {items.map((p, i) => {
        const on = open === i;
        return (
          <div
            key={p.name}
            className={cx(
              "overflow-hidden rounded-[44px] border transition-colors duration-500",
              on ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink/40"
            )}
          >
            <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center gap-4 p-3 pr-4 text-left md:gap-6">
              <span className={cx("grid size-14 shrink-0 place-items-center rounded-full md:size-16", on ? "bg-paper text-ink" : "bg-cloud text-ink")}>
                <Donut v={MATURITY[p.status] ?? 0.5} on={on} />
              </span>
              <span className="flex-1 font-display text-xl leading-tight font-semibold tracking-tight md:text-3xl">{p.name}</span>
              <span className={cx("hidden rounded-full border px-4 py-1.5 text-sm sm:inline", on ? "border-paper/30" : "border-ink/20")}>
                {p.status}
              </span>
              <span className={cx("relative grid size-12 shrink-0 place-items-center rounded-full border transition-transform duration-500 md:size-14", on ? "rotate-45 border-paper/40" : "border-ink/25")}>
                <span className="absolute h-[2px] w-5 rounded-full bg-current" />
                <span className="absolute h-5 w-[2px] rounded-full bg-current" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.6, ease: [0.3, 0.7, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-6 px-6 pt-2 pb-9 md:grid-cols-12 md:px-24 md:pb-12">
                    <p className="text-lg leading-relaxed text-paper/75 md:col-span-7">{p.text}</p>
                    <div className="flex flex-wrap content-start gap-2 md:col-span-5">
                      {p.points.map((pt) => (
                        <span key={pt} className="rounded-full border border-paper/30 px-4 py-1.5 text-sm">
                          {pt}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Programs({ compact = false }: { compact?: boolean }) {
  return (
    <div className="py-28 md:py-44">
      <Wrap>
        <div className="mb-14 grid items-end gap-8 md:grid-cols-12">
          <H2 className="md:col-span-8">
            <Words text="What the lab is working on." />
          </H2>
          <p className="max-w-sm text-lg leading-relaxed text-steel md:col-span-4 md:justify-self-end">
            Each ring shows how far a programme has travelled: bench, prototype, then field testing.
          </p>
        </div>
        <ProgramList items={compact ? PROGRAMS.slice(0, 4) : PROGRAMS} />
        {compact && (
          <div className="mt-10">
            <Pill to="/research">All six programmes</Pill>
          </div>
        )}
      </Wrap>
    </div>
  );
}

/* ================================================================ WAITLIST */
const INTERESTS = ["At home", "Care", "Retail", "Workshop", "Research partner"];

export function Waitlist({
  title = "Reserve a DBIT-01.",
  lead = "Tell us where you'd want help. We're placing the first units with homes, clinics and shops that can teach us something, and we write back personally.",
}: {
  title?: string;
  lead?: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [picks, setPicks] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "error" | "sending" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setState("error");
      return;
    }
    setState("sending");
    setTimeout(() => setState("done"), 1000);
  };

  const field =
    "h-14 w-full rounded-full border border-paper/15 bg-graphite px-7 text-paper outline-none transition-colors focus:border-paper/60";

  return (
    <Wrap className="py-28 md:py-44">
      <div className="grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <H2>
            <Words text={title} />
          </H2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-paper/65">{lead}</p>

          <div className="mt-12 flex items-center gap-6">
            <Magnetic>
              <div className="relative grid size-36 place-items-center rounded-full bg-paper text-ink md:size-44">
                <CircularText
                  text="DBIT · A DYPOL LABS COMPANY · HUMANOID ROBOTICS · "
                  size={176}
                  className="spin-slow absolute inset-0 size-full p-2.5"
                />
                <Mark className="size-10" />
              </div>
            </Magnetic>
            <p className="max-w-[15rem] text-sm leading-relaxed text-paper/60">
              DBIT is a <DypolLockup className="mx-0.5 text-paper" /> company. Every reply comes from the engineers who
              build the robot.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            {state === "done" ? (
              <motion.div
                key="done"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 160, damping: 16 }}
                className="mx-auto grid aspect-square w-[min(86vw,480px)] place-items-center rounded-full bg-paper p-12 text-center text-ink"
              >
                <div>
                  <Mark className="mx-auto size-12" />
                  <div className="mt-5 font-display text-4xl leading-tight font-semibold tracking-tight md:text-5xl">
                    Thank you, {name.split(" ")[0]}.
                  </div>
                  <p className="mx-auto mt-4 max-w-xs text-steel">
                    You're on the list. The DBIT team at DYPOL LABS will write to {email} when a pilot slot opens.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col gap-4"
                noValidate
              >
                <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Name" />
                <input className={field} placeholder="Email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />

                <div className="mt-2 text-sm text-paper/60">Where would you want help?</div>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((t) => {
                    const on = picks.includes(t);
                    return (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setPicks((s) => (on ? s.filter((x) => x !== t) : [...s, t]))}
                        className={cx(
                          "rounded-full border px-5 py-2.5 text-[15px] transition-all duration-300",
                          on ? "scale-[1.03] border-paper bg-paper text-ink" : "border-paper/25 hover:border-paper/60"
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>

                <textarea
                  rows={3}
                  className="mt-2 w-full resize-none rounded-[28px] border border-paper/15 bg-graphite px-7 py-4 text-paper outline-none transition-colors focus:border-paper/60"
                  placeholder="What's the one chore you'd hand over first?"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  aria-label="Message"
                />

                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <Pill type="submit" variant="paper" size="lg" disabled={state === "sending"}>
                    {state === "sending" ? "Sending…" : "Join the waitlist"}
                  </Pill>
                  {state === "error" && (
                    <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="rounded-full border border-paper/30 px-4 py-2 text-sm">
                      Add your name and a valid email first.
                    </motion.span>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Wrap>
  );
}

/* ================================================================ FAQ */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Wrap className="py-28 md:py-44">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <H2>
            <Words text="Fair questions." />
          </H2>
          <p className="mt-6 max-w-xs text-lg text-steel">Straight answers, including the ones about what isn't ready yet.</p>
          <div className="mt-8">
            <Pill scroll="waitlist" variant="outline">
              Ask us something else
            </Pill>
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-8">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={cx("overflow-hidden rounded-[40px] border transition-colors duration-500", on ? "border-ink bg-snow" : "border-ink/15")}>
                <button onClick={() => setOpen(on ? null : i)} className="flex w-full items-center gap-4 py-3 pr-3 pl-7 text-left md:pl-9">
                  <span className="flex-1 font-display text-lg leading-snug font-semibold tracking-tight md:text-2xl">{f.q}</span>
                  <span className={cx("relative grid size-12 shrink-0 place-items-center rounded-full transition-all duration-500", on ? "rotate-45 bg-ink text-paper" : "bg-cloud")}>
                    <span className="absolute h-[2px] w-4 rounded-full bg-current" />
                    <span className="absolute h-4 w-[2px] rounded-full bg-current" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-7 pb-8 text-lg leading-relaxed text-steel md:px-9">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Wrap>
  );
}

/* ================================================================ FOOTER */
export function FooterBody() {
  return (
    <div className="relative overflow-hidden pt-24 md:pt-36">
      <Wrap>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Mark className="size-10" />
              <span className="font-display text-4xl font-bold tracking-tight">DBIT</span>
            </div>
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/65">
              Humanoid robots that take on the daily work, designed, researched and built by one team.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-paper/20 py-2 pr-6 pl-2">
              <span className="grid size-11 place-items-center rounded-full bg-paper text-ink">
                <svg viewBox="0 0 46 28" className="h-4 w-auto" aria-hidden>
                  <circle cx="14" cy="14" r="11.5" fill="none" stroke="currentColor" strokeWidth="3" />
                  <circle cx="32" cy="14" r="12.5" fill="currentColor" />
                </svg>
              </span>
              <span className="text-sm leading-tight">
                <span className="block text-paper/55">A company of</span>
                <span className="font-display text-lg font-bold tracking-tight [word-spacing:0.16em]">DYPOL LABS</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mb-5 text-sm text-paper/50">Explore</div>
            <div className="flex flex-wrap gap-2">
              {ROUTES.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  className="rounded-full border border-paper/25 px-6 py-2.5 text-[15px] transition-colors duration-300 hover:bg-paper hover:text-ink"
                >
                  {r.label}
                </Link>
              ))}
              <button
                onClick={() => scrollToId("waitlist")}
                className="rounded-full bg-paper px-6 py-2.5 text-[15px] font-semibold text-ink transition-transform hover:scale-105"
              >
                Waitlist
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-5 text-sm text-paper/50">Good to know</div>
            <p className="text-[15px] leading-relaxed text-paper/65">
              DBIT-01 is a development platform. Specifications on this site are design targets and will change as we
              test.
            </p>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-paper/10 pt-8 text-sm text-paper/50 md:flex-row">
          <span>© 2026 DBIT. A DYPOL LABS company. All rights reserved.</span>
          <span>Designed and engineered by the DBIT team at DYPOL LABS.</span>
        </div>
      </Wrap>

      {/* oversized wordmark */}
      <div className="pointer-events-none mt-6 flex justify-center overflow-hidden select-none" aria-hidden>
        <div className="flex font-display text-[36vw] leading-[0.78] font-bold tracking-[-0.06em] text-paper/90">
          {"DBIT".split("").map((c, i) => (
            <motion.span
              key={i}
              initial={{ y: "70%" }}
              whileInView={{ y: "12%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.3, ease: [0.2, 0.8, 0.1, 1], delay: i * 0.1 }}
              className="inline-block"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );
}
