import Lenis from "lenis";

// Offline development keeps native touch behavior and the CSS scroll timeline.
export function start() {
  const lenis = new Lenis({ autoRaf: true, syncTouch: false, stopInertiaOnNavigate: true });
  document.documentElement.classList.add("native-timeline");
  return () => {
    lenis.destroy();
    document.documentElement.classList.remove("native-timeline");
  };
}

export default function StaticGradient() {
  return null;
}
