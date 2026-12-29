"use client";

import { useEffect, type PointerEvent, type ReactNode } from "react";
import {
  inView, motion, stagger, useAnimate, useReducedMotion, useScroll, useSpring,
} from "framer-motion";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX: scrollYProgress }} />;
}

export function RevealList({ children, className }: { children: ReactNode; className: string }) {
  const [scope, animate] = useAnimate<HTMLUListElement>();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    return inView(scope.current, () => {
      animate("li", { opacity: [0.15, 1], y: [24, 0] }, {
        duration: 0.65,
        delay: stagger(0.055),
        ease: [0.22, 1, 0.36, 1],
      });
    });
  }, [animate, reduced, scope]);

  return <ul className={className} ref={scope}>{children}</ul>;
}

const spring = { stiffness: 160, damping: 22 };

export function ProjectPoster({ art }: { art: string }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rotateX.set(14 * (0.5 - (event.clientY - bounds.top) / bounds.height));
    rotateY.set(18 * ((event.clientX - bounds.left) / bounds.width - 0.5));
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div className="scene" aria-hidden="true" onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <motion.div className="poster grid place-items-center" style={{ rotateX, rotateY }}>
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <motion.path
            d={art}
            initial={false}
            whileInView={reduced ? undefined : { pathLength: [0, 1] }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.35, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
