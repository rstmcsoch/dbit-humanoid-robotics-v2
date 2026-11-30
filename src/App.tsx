import Lenis from "lenis";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Cursor, Menu, Nav, Preloader, ScrollRing, WipeFace } from "./components/Chrome";
import { getLenis, NavContext, parsePath, scrollTop, setLenis } from "./lib/nav";
import { ReadyContext } from "./lib/ready";
import Company from "./pages/Company";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Robot from "./pages/Robot";

const TITLES: Record<string, string> = {
  "/": "DBIT | Humanoid robots for daily work · a DYPOL LABS company",
  "/robot": "DBIT-01 | The humanoid built for rooms made for people",
  "/research": "Research | DBIT, a DYPOL LABS company",
  "/company": "Company | DBIT, a DYPOL LABS company",
};

export default function App() {
  const reduced = useReducedMotion();
  const [path, setPath] = useState(parsePath());
  const [ready, setReady] = useState(false);
  const [booted, setBooted] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scope, animate] = useAnimate();
  const busy = useRef(false);
  const pathRef = useRef(path);
  pathRef.current = path;

  /* smooth scrolling */
  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    setLenis(l);
    let raf = 0;
    const loop = (t: number) => {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      setLenis(null);
    };
  }, [reduced]);

  /* lock scroll while the preloader is on screen */
  useEffect(() => {
    if (ready) {
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    } else {
      getLenis()?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, [ready, booted]);

  /* browser back / forward */
  useEffect(() => {
    const on = () => setPath(parsePath());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);

  useEffect(() => {
    document.title = TITLES[path] ?? TITLES["/"];
    window.scrollTo(0, 0);
    getLenis()?.scrollTo(0, { immediate: true });
  }, [path]);

  const go = useCallback(
    async (to: string) => {
      if (busy.current) return;
      if (to === pathRef.current) {
        scrollTop();
        return;
      }
      busy.current = true;
      const ease = [0.7, 0, 0.2, 1] as const;
      await animate(scope.current, { clipPath: "circle(150% at 50% 50%)" }, { duration: 0.8, ease });
      window.location.hash = to;
      setPath(to);
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true });
      await new Promise((r) => setTimeout(r, 220));
      await animate(scope.current, { clipPath: "circle(0% at 50% 50%)" }, { duration: 0.8, ease });
      busy.current = false;
    },
    [animate, scope]
  );

  const nav = useMemo(() => ({ path, go }), [path, go]);

  const Page = path === "/robot" ? Robot : path === "/research" ? Research : path === "/company" ? Company : Home;

  return (
    <NavContext.Provider value={nav}>
      <ReadyContext.Provider value={ready}>
        <div className="grain-fixed" aria-hidden />
        <Cursor />

        {!booted && (
          <Preloader
            onDone={() => {
              setReady(true);
              setTimeout(() => setBooted(true), 150);
            }}
          />
        )}

        <Nav onMenu={() => setMenu(true)} />
        <Menu open={menu} onClose={() => setMenu(false)} />
        <ScrollRing />

        <main>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={path}>
              <Page />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* circular page wipe */}
        <div
          ref={scope}
          className="pointer-events-none fixed inset-0 z-[95]"
          style={{ clipPath: "circle(0% at 50% 50%)" }}
          aria-hidden
        >
          <WipeFace />
        </div>
      </ReadyContext.Provider>
    </NavContext.Provider>
  );
}
