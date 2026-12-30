"use client";

import { createContext, useContext, useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { inView, motion, stagger, useAnimate, useSpring } from "motion/react";

const State = createContext({
  playing: false, ready: false, toggle: () => {}, openCommands: () => {},
  commands: false, closeCommands: () => {}, section: "",
});
export const useWorkspace = () => useContext(State);
export const ease = [.22, 1, .36, 1] as const;

export function Workspace({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const playing = enabled === true;
  const [commands, setCommands] = useState(false);
  const [section, setSection] = useState("");
  const [scope, animate] = useAnimate<HTMLDivElement>();

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let allowed = true;
      try { allowed = localStorage.getItem("workspace-motion") !== "off"; } catch {}
      setEnabled(!preference.matches && allowed);
    }
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommands(value => !value);
      }
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section, footer"));
    function update() {
      const current = sections.filter(node => node.getBoundingClientRect().top <= innerHeight * .38);
      setSection(scrollY + innerHeight >= document.documentElement.scrollHeight - 3 ? "contact" : current.at(-1)?.id ?? "");
    }
    sync();
    update();
    preference.addEventListener("change", sync);
    addEventListener("keydown", shortcut);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      preference.removeEventListener("change", sync);
      removeEventListener("keydown", shortcut);
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const root = scope.current;
    let active = true;
    let dispose: (() => void) | undefined;
    import("workspace-scroll").catch(() => import("./offline")).then(({ start }) => {
      if (active) dispose = start();
    });
    if (!scrollY) {
      animate("h1 span span", { y: ["100%", "0%"] }, { duration: .73, ease, delay: stagger(.08) });
      animate(".picture", { opacity: [.3, 1], scale: [.98, 1] }, { duration: .8, ease });
    }
    const reveal = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const stop = inView(reveal, node => {
      animate(node, { y: [26, 0], opacity: [.45, 1] }, { duration: .76, ease });
    });
    return () => {
      active = false;
      dispose?.();
      stop();
      scope.animations.forEach(animation => animation.cancel());
      root.querySelectorAll<HTMLElement>("h1 span span, .picture, [data-reveal]").forEach(element => {
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
      });
    };
  }, [animate, scope, playing]);

  function toggle() {
    try { localStorage.setItem("workspace-motion", playing ? "off" : "on"); } catch {}
    setEnabled(!playing);
  }
  const ready = enabled !== null;
  return (
    <State.Provider value={{ playing, ready, toggle, commands, section,
      openCommands: () => setCommands(true), closeCommands: () => setCommands(false) }}>
      <div id="top" ref={scope} className={ready ? playing ? "ready playing" : "ready" : ""}>
        {children}
      </div>
    </State.Provider>
  );
}

export function Tilt({ children }: { children: ReactNode }) {
  const { playing } = useWorkspace();
  const x = useSpring(0, { stiffness: 180, damping: 26 });
  const y = useSpring(0, { stiffness: 180, damping: 26 });
  function move(event: PointerEvent<HTMLDivElement>) {
    if (!playing || event.pointerType !== "mouse" || !matchMedia("(pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const limit = (n: number) => Math.max(-4, Math.min(4, n * 8));
    x.set(limit(.5 - (event.clientY - rect.top) / rect.height));
    y.set(limit((event.clientX - rect.left) / rect.width - .5));
  }
  const reset = () => { x.set(0); y.set(0); };
  return (
    <div className="perspective" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
      <motion.div className="layers" style={{ rotateX: playing ? x : 0, rotateY: playing ? y : 0 }}>
        {children}
      </motion.div>
    </div>
  );
}
