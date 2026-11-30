import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useState } from "react";
import { img } from "../assets";
import { ROUTES } from "../data";
import { getLenis, Link, scrollToId, scrollTop, useNav } from "../lib/nav";
import { CircularText, cx, DypolLockup, Mark, Pill } from "../lib/ui";

/* ================================================================ Preloader
   Two curved doors split open over a head that comes into focus. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 2600);
      const eased = 1 - Math.pow(1 - p, 2.2);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setOpen(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onDone, 1500);
    return () => clearTimeout(t);
  }, [open, onDone]);

  const ease = [0.76, 0, 0.18, 1] as const;
  const C = 2 * Math.PI * 118;

  return (
    <div className="fixed inset-0 z-[100]" aria-hidden>
      {/* top door */}
      <motion.div
        className="grain-l absolute inset-x-0 top-0 h-[51%] bg-ink"
        style={{ borderBottomLeftRadius: "50% 70px", borderBottomRightRadius: "50% 70px" }}
        animate={{ y: open ? "-104%" : 0 }}
        transition={{ duration: 1.1, ease, delay: 0.25 }}
      />
      {/* bottom door */}
      <motion.div
        className="grain-l absolute inset-x-0 bottom-0 h-[51%] bg-ink"
        style={{ borderTopLeftRadius: "50% 70px", borderTopRightRadius: "50% 70px" }}
        animate={{ y: open ? "104%" : 0 }}
        transition={{ duration: 1.1, ease, delay: 0.25 }}
      />

      {/* corner credits ride on the doors */}
      <motion.div
        className="absolute top-6 left-6 flex items-center gap-3 text-paper md:top-10 md:left-12"
        animate={{ y: open ? "-300%" : 0, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
      >
        <Mark className="size-8" />
        <span className="font-display text-2xl font-bold tracking-tight">DBIT</span>
      </motion.div>
      <motion.div
        className="absolute bottom-6 left-6 text-sm text-paper/60 md:bottom-10 md:left-12"
        animate={{ y: open ? "300%" : 0, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
      >
        A <DypolLockup className="mx-1 text-paper" /> company
      </motion.div>
      <motion.div
        className="absolute right-6 bottom-6 rounded-full border border-paper/25 px-5 py-2 font-display text-lg text-paper tabular-nums md:right-12 md:bottom-10"
        animate={{ y: open ? "300%" : 0, opacity: open ? 0 : 1 }}
        transition={{ duration: 0.9, ease, delay: 0.2 }}
      >
        {String(count).padStart(3, "0")}
      </motion.div>

      {/* the lens */}
      <motion.div
        className="absolute top-1/2 left-1/2 size-[min(62vw,280px)] -translate-x-1/2 -translate-y-1/2"
        animate={open ? { scale: 1.7, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.5, 0, 0.2, 1], delay: open ? 0.05 : 0 }}
      >
        <div className="absolute inset-[22px] overflow-hidden rounded-full bg-graphite">
          <img
            src={img.head}
            alt=""
            className="size-full object-cover"
            style={{
              filter: `grayscale(${1 - count / 100}) contrast(1.05) brightness(${0.45 + count / 190})`,
              transform: `scale(${1.35 - count / 330})`,
              objectPosition: "50% 30%",
            }}
          />
        </div>
        <svg viewBox="0 0 280 280" className="absolute inset-0 -rotate-90">
          <circle cx="140" cy="140" r="118" fill="none" stroke="rgba(240,241,242,.14)" strokeWidth="2" />
          <circle
            cx="140"
            cy="140"
            r="118"
            fill="none"
            stroke="#f0f1f2"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - count / 100)}
          />
        </svg>
        <CircularText
          text="DBIT · A DYPOL LABS COMPANY · HUMANOID ROBOTICS · "
          size={280}
          className="spin-slow absolute inset-0 scale-[1.18] text-paper/35"
        />
      </motion.div>
    </div>
  );
}

/* ================================================================ Page wipe overlay content */
export function WipeFace() {
  return (
    <div className="grain-l flex size-full flex-col items-center justify-center gap-4 bg-ink text-paper">
      <Mark className="size-14" />
      <div className="font-display text-6xl font-bold tracking-tighter md:text-8xl">DBIT</div>
      <div className="text-sm text-paper/55">
        A <DypolLockup className="mx-1 text-paper" /> company
      </div>
    </div>
  );
}

/* ================================================================ Nav */
export function Nav({ onMenu }: { onMenu: () => void }) {
  const { path } = useNav();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (y > prev && y > 160) setHidden(true);
    else if (y < prev) setHidden(false);
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 text-white mix-blend-difference md:top-6">
      <motion.nav
        animate={{ y: hidden ? "-160%" : 0 }}
        transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
        className="pointer-events-auto flex h-14 items-center gap-1 rounded-full border border-white/40 pr-1.5 pl-2 md:h-[60px]"
      >
        <Link to="/" className="flex items-center gap-2 rounded-full py-1 pr-3 pl-2" data-cursor="Home">
          <Mark className="size-7" />
          <span className="font-display text-xl font-bold tracking-tight">DBIT</span>
        </Link>

        <div className="hidden items-center md:flex">
          {ROUTES.slice(1).map((r) => (
            <Link
              key={r.to}
              to={r.to}
              className={cx(
                "relative rounded-full px-5 py-2 text-[15px] font-medium transition-colors",
                path === r.to ? "bg-white text-black" : "hover:bg-white/15"
              )}
            >
              {r.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => scrollToId("waitlist")}
          className="ml-1 hidden h-11 items-center rounded-full bg-white px-6 text-[15px] font-semibold text-black transition-transform hover:scale-[1.04] md:flex"
        >
          Join the waitlist
        </button>

        <button
          onClick={onMenu}
          aria-label="Open menu"
          className="ml-1 flex size-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/40 transition-colors hover:bg-white/15"
        >
          <span className="h-[2px] w-5 rounded-full bg-white" />
          <span className="h-[2px] w-3 rounded-full bg-white" />
        </button>
      </motion.nav>
    </div>
  );
}

/* ================================================================ Full-screen menu with circular reveal */
export function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { path, go } = useNav();
  const [hover, setHover] = useState<string | null>(null);
  const pics: Record<string, string> = {
    "/": img.hero,
    "/robot": img.head,
    "/research": img.hand,
    "/company": img.lab,
  };
  const shown = hover ?? path;

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="grain-l fixed inset-0 z-[60] overflow-hidden bg-ink text-paper"
          initial={{ clipPath: "circle(0% at 93% 6%)" }}
          animate={{ clipPath: "circle(150% at 93% 6%)" }}
          exit={{ clipPath: "circle(0% at 93% 6%)" }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="mx-auto grid h-full max-w-[1500px] grid-cols-1 items-center gap-10 px-6 py-24 md:grid-cols-12 md:px-12">
            <ul className="md:col-span-7">
              {[...ROUTES, { to: "wait", label: "Waitlist" }].map((r, i) => (
                <motion.li
                  key={r.to}
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.8, ease: [0.2, 0.8, 0.1, 1] }}
                  onMouseEnter={() => setHover(r.to)}
                  onMouseLeave={() => setHover(null)}
                >
                  <button
                    className="group flex items-center gap-5 py-1 text-left md:py-2"
                    onClick={() => {
                      onClose();
                      if (r.to === "wait") setTimeout(() => scrollToId("waitlist"), 700);
                      else setTimeout(() => go(r.to), 450);
                    }}
                  >
                    <span
                      className={cx(
                        "size-3 shrink-0 rounded-full bg-paper transition-all duration-500 md:size-5",
                        path === r.to ? "scale-100" : "scale-0 group-hover:scale-100"
                      )}
                    />
                    <span className="font-display text-[clamp(2.8rem,8.5vw,8rem)] leading-[1.02] font-semibold tracking-[-0.04em] transition-transform duration-500 group-hover:translate-x-3">
                      {r.label}
                    </span>
                  </button>
                </motion.li>
              ))}
            </ul>

            <div className="relative hidden h-full items-center justify-center md:col-span-5 md:flex">
              <div className="relative aspect-square w-[min(34vw,460px)]">
                <CircularText
                  text="DBIT · A DYPOL LABS COMPANY · HUMANOID ROBOTICS · "
                  size={560}
                  className="spin-slower absolute top-1/2 left-1/2 w-[118%] -translate-x-1/2 -translate-y-1/2 text-paper/30"
                />
                <div className="absolute inset-0 overflow-hidden rounded-full bg-graphite">
                  <AnimatePresence mode="popLayout">
                    <motion.img
                      key={pics[shown] ?? img.hero}
                      src={pics[shown] ?? img.hero}
                      alt=""
                      className="absolute inset-0 size-full object-cover"
                      initial={{ clipPath: "circle(0% at 50% 50%)", scale: 1.25 }}
                      animate={{ clipPath: "circle(75% at 50% 50%)", scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: [0.3, 0.7, 0.2, 1] }}
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-6 text-sm text-paper/55 md:bottom-10 md:left-12">
            DBIT is a <DypolLockup className="mx-1 text-paper" /> company
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="absolute top-5 right-5 flex size-14 items-center justify-center rounded-full border border-paper/30 transition-transform duration-500 hover:rotate-90 md:top-8 md:right-10"
          >
            <span className="absolute h-[2px] w-6 rotate-45 rounded-full bg-paper" />
            <span className="absolute h-[2px] w-6 -rotate-45 rounded-full bg-paper" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ================================================================ Cursor ring */
export function Cursor() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 520, damping: 42, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 520, damping: 42, mass: 0.5 });
  const [label, setLabel] = useState("");
  const [big, setBig] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
    };
    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor],a,button,input,select,textarea"
      );
      setBig(!!el);
      setLabel(el?.getAttribute("data-cursor") ?? "");
    };
    const leave = () => setShown(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[120] hidden md:block"
    >
      <motion.div
        animate={{
          width: label ? 88 : big ? 56 : 18,
          height: label ? 88 : big ? 56 : 18,
          opacity: shown ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className={cx(
          "-translate-x-1/2 -translate-y-1/2 rounded-full",
          label
            ? "flex items-center justify-center bg-ink text-xs font-semibold text-paper"
            : "bg-white mix-blend-difference"
        )}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}

/* ================================================================ Scroll progress ring / back to top */
export function ScrollRing() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0.02, 0.06], [0, 1]);
  const scale = useTransform(scrollYProgress, [0.02, 0.06], [0.6, 1]);
  return (
    <motion.button
      style={{ opacity, scale }}
      onClick={() => scrollTop()}
      aria-label="Back to top"
      className="fixed right-4 bottom-4 z-50 flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-[0_8px_30px_rgba(0,0,0,.25)] md:right-8 md:bottom-8"
    >
      <svg viewBox="0 0 56 56" className="absolute inset-0 -rotate-90">
        <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(240,241,242,.18)" strokeWidth="2" />
        <motion.circle
          cx="28"
          cy="28"
          r="25"
          fill="none"
          stroke="#f0f1f2"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </motion.button>
  );
}

export function PillRow({ onWaitlist = true }: { onWaitlist?: boolean }) {
  return onWaitlist ? (
    <Pill scroll="waitlist" variant="ink">
      Join the waitlist
    </Pill>
  ) : null;
}
