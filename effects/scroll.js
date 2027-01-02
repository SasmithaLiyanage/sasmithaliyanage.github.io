import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function start() {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: .09, syncTouch: false, stopInertiaOnNavigate: true });
  const tick = seconds => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  const context = gsap.context(() => {
    gsap.from(".ending", { y: 28, ease: "none",
      scrollTrigger: { trigger: "footer", start: "top bottom", end: "top 54%", scrub: .7 } });
  });
  let active = true;
  let timer;
  const refresh = () => {
    if (!active) return;
    clearTimeout(timer);
    timer = setTimeout(() => ScrollTrigger.refresh(), 100);
  };
  document.fonts.ready.then(refresh);
  window.addEventListener("load", refresh);
  return () => {
    active = false;
    clearTimeout(timer);
    window.removeEventListener("load", refresh);
    gsap.ticker.remove(tick);
    lenis.destroy();
    context.revert();
  };
}
