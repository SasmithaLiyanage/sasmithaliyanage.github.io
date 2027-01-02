import Lenis from "lenis";

export function start() {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: .08,
    smoothWheel: true,
    syncTouch: false,
    stopInertiaOnNavigate: true,
  });

  // Let the browser own fragment navigation, history, focus and keyboard scrolling.
  function interrupt() {
    if (lenis.isScrolling !== "smooth") return;
    lenis.stop();
    lenis.start();
  }
  function click(event: MouseEvent) {
    if (event.target instanceof Element && event.target.closest('a[href^="#"]')) interrupt();
  }
  function keydown(event: KeyboardEvent) {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " ", "Tab", "Enter"].includes(event.key)) {
      interrupt();
    }
  }

  document.addEventListener("click", click);
  document.addEventListener("keydown", keydown);
  return () => {
    document.removeEventListener("click", click);
    document.removeEventListener("keydown", keydown);
    lenis.destroy();
  };
}
