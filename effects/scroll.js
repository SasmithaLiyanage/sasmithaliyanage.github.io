import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function start() {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: .09, syncTouch: false, stopInertiaOnNavigate: true });
  const tick = seconds => lenis.raf(seconds * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  const media = gsap.matchMedia();
  const cards = Array.from(document.querySelectorAll(".spreads article"));
  media.add("(min-width: 1000px) and (min-height: 760px)", () => {
    gsap.to(".parallax", { y: 32, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .8 } });
    cards.slice(1).forEach((card, i) => {
      gsap.to(cards[i].querySelector(".spread"), { scale: .95, ease: "none",
        scrollTrigger: { trigger: card, start: "top 84%", end: "top 110px", scrub: true } });
    });
  });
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
  const observer = new ResizeObserver(refresh);
  cards.forEach(card => observer.observe(card));
  document.fonts.ready.then(refresh);
  window.addEventListener("load", refresh);
  return () => {
    active = false;
    clearTimeout(timer);
    window.removeEventListener("load", refresh);
    observer.disconnect();
    gsap.ticker.remove(tick);
    lenis.destroy();
    context.revert();
    media.revert();
  };
}
