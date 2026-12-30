"use client";

import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useWorkspace } from "./Motion";

const Gradient = lazy(() => import("workspace-gradient"));

class GradientBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Atmosphere() {
  const { playing } = useWorkspace();
  const [target, setTarget] = useState<Element | null>(null);

  useEffect(() => {
    if (!playing || !window.WebGL2RenderingContext) return;
    const hosts = document.querySelectorAll(".atmosphere");
    const visible = new Set<Element>();
    let lost = false;
    function sync() {
      setTarget(lost || document.hidden ? null : visible.values().next().value ?? null);
    }
    function onLoss() { lost = true; sync(); }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    });
    hosts.forEach(host => {
      observer.observe(host);
      host.addEventListener("webglcontextlost", onLoss, true);
    });
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      hosts.forEach(host => host.removeEventListener("webglcontextlost", onLoss, true));
    };
  }, [playing]);

  if (!playing || !target) return null;
  return createPortal(
    <GradientBoundary><Suspense fallback={null}><Gradient /></Suspense></GradientBoundary>,
    target,
  );
}
