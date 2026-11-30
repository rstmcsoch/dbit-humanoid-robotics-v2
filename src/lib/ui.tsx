import { animate, motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, scrollToId } from "./nav";

export const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(" ");

/* ---------------------------------------------------------------- Pill button
   Circular fill wipe on hover. No arrows, no square corners. */
type Variant = "ink" | "paper" | "outline" | "outlineLight";
const VARIANTS: Record<Variant, { base: string; fill: string; hover: string }> = {
  ink: { base: "bg-ink text-paper", fill: "bg-paper", hover: "group-hover:text-ink" },
  paper: { base: "bg-paper text-ink", fill: "bg-ink", hover: "group-hover:text-paper" },
  outline: { base: "border border-ink/25 text-ink", fill: "bg-ink", hover: "group-hover:text-paper" },
  outlineLight: { base: "border border-paper/30 text-paper", fill: "bg-paper", hover: "group-hover:text-ink" },
};

type PillProps = {
  children: ReactNode;
  to?: string;
  scroll?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  cursor?: string;
};

export function Pill({
  children,
  to,
  scroll,
  onClick,
  variant = "ink",
  size = "md",
  className,
  type = "button",
  disabled,
  cursor,
}: PillProps) {
  const v = VARIANTS[variant];
  const cls = cx(
    "group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium whitespace-nowrap select-none",
    size === "lg" ? "h-16 px-10 text-lg" : "h-12 px-7 text-[15px]",
    v.base,
    disabled && "pointer-events-none opacity-50",
    className
  );
  const inner = (
    <>
      <span
        aria-hidden
        className={cx(
          "absolute bottom-0 left-1/2 aspect-square w-full -translate-x-1/2 translate-y-1/2 scale-0 rounded-full transition-transform duration-[650ms] ease-[cubic-bezier(.3,.7,.2,1)] group-hover:scale-[2.6]",
          v.fill
        )}
      />
      <span className={cx("relative z-10 flex items-center gap-2 transition-colors duration-500", v.hover)}>
        {children}
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} onClick={onClick} data-cursor={cursor}>
        {inner}
      </Link>
    );
  return (
    <button
      type={type}
      className={cls}
      disabled={disabled}
      data-cursor={cursor}
      onClick={() => {
        onClick?.();
        if (scroll) scrollToId(scroll);
      }}
    >
      {inner}
    </button>
  );
}

/* ---------------------------------------------------------------- Magnetic */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 14, mass: 0.4 });
  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={className}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------------------------------- Words: masked slide-in */
export function Words({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden>
          {i > 0 && " "}
          <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "118%", rotate: 5 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.1, 1], delay: delay + i * 0.045 }}
            >
              {w}
            </motion.span>
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------------------------------------------------------------- Count up */
export function CountUp({
  to,
  decimals = 0,
  className,
}: {
  to: number;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.2, 0.7, 0.1, 1], onUpdate: (l) => setV(l) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {v.toFixed(decimals)}
    </span>
  );
}

/* ---------------------------------------------------------------- Circular text */
export function CircularText({
  text,
  size = 150,
  className,
}: {
  text: string;
  size?: number;
  className?: string;
}) {
  const raw = useId();
  const id = "ct" + raw.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} aria-hidden>
      <defs>
        <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text fontSize="13.2" letterSpacing="1.1" fill="currentColor" fontWeight="600" fontFamily="var(--font-display)">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </svg>
  );
}

/* ---------------------------------------------------------------- Brand marks */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <circle cx="20" cy="20" r="7" fill="currentColor" />
    </svg>
  );
}

export function DypolLockup({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 46 28" className="h-[1.1em] w-auto" aria-hidden>
        <circle cx="14" cy="14" r="11.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        <circle cx="32" cy="14" r="12.5" fill="currentColor" />
      </svg>
      <span className="font-display font-bold tracking-tight [word-spacing:0.16em]">DYPOL LABS</span>
    </span>
  );
}

/* ---------------------------------------------------------------- Tag chip */
export function Tag({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium",
        tone === "dark" ? "border-ink/20 text-ink" : "border-paper/25 text-paper",
        className
      )}
    >
      <span className="size-2 rounded-full bg-current" />
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- Dome section wrapper */
const BG: Record<string, string> = {
  ink: "bg-ink",
  coal: "bg-coal",
  paper: "bg-paper",
  cloud: "bg-cloud",
  snow: "bg-snow",
  mist: "bg-mist",
  graphite: "bg-graphite",
};
const isDark = (t: string) => t === "ink" || t === "coal" || t === "graphite";

export function Dome({
  from,
  to,
  children,
  className,
  id,
}: {
  from: string;
  to: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div className={BG[from]}>
      <section
        id={id}
        className={cx(
          "dome relative overflow-x-clip",
          BG[to],
          isDark(to) ? "grain-l text-paper" : "grain text-ink",
          className
        )}
      >
        {children}
      </section>
    </div>
  );
}

export function Flat({
  tone,
  children,
  className,
  id,
}: {
  tone: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cx("relative", BG[tone], isDark(tone) ? "grain-l text-paper" : "grain text-ink", className)}
    >
      {children}
    </section>
  );
}

export const H2 = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2
    className={cx(
      "font-display text-[clamp(2.5rem,6.2vw,6.2rem)] leading-[0.94] font-semibold tracking-[-0.04em]",
      className
    )}
  >
    {children}
  </h2>
);

export const Wrap = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("mx-auto w-full max-w-[1500px] px-6 md:px-12", className)}>{children}</div>
);
