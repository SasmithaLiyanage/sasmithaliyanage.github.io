"use client";

import { useEffect, useRef } from "react";
import { useWorkspace } from "./Motion";

const sides = [0, 90, 180, 270];

function Circuits() {
  return (
    <svg className="wiring" viewBox="-560 -560 1120 1120" fill="none">
      <defs>
        <pattern id="vias" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1" fill="#757575" />
        </pattern>
      </defs>
      <rect x="-510" y="-510" width="1020" height="1020" fill="url(#vias)" opacity=".34" />
      {sides.map((angle, side) => (
        <g key={angle} transform={`rotate(${angle})`}>
          {Array.from({ length: 39 }, (_, i) => {
            const x = (i - 19) * 7;
            const group = Math.floor(i / 5);
            const y = -175 - (group * 43 + side * 17) % 68 - Math.abs(i - 19) * 2;
            const dx = (group - 3.8) * 29;
            const end = -365 - ((group + side) * 29 + i * 5) % 114;
            const d = `M${x} -130 V${y} l${dx} ${-Math.abs(dx)} V${end} l${dx} ${-Math.abs(dx)} v-120`;
            const live = (i + side * 3) % 9 === 2;
            return (
              <g key={i}>
                <path d={d} stroke={live ? "#e8352c" : i % 4 ? "#393a3e" : "#656469"} strokeWidth={live ? 1.8 : 1} />
                <circle cx={x + dx} cy={end} r={live ? 3.5 : 2.3} fill={live ? "#ff4937" : "#757477"} />
                {live && <path className="charge" d={d} stroke="#ffad89" strokeWidth="3" strokeDasharray="13 540" style={{ animationDelay: -i * .37 + "s" }} />}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

function Socket() {
  return (
    <svg viewBox="-200 -200 400 400">
      <defs>
        <linearGradient id="steel" x2="1" y2=".5">
          {["#999", "#35363a", "#f9f8f3", "#777", "#252527", "#ccc"].map((color, i) =>
            <stop key={i} offset={i / 5} stopColor={color} />)}
        </linearGradient>
        <pattern id="pins" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" rx="2" fill="#29282a" />
          <circle cx="3" cy="3" r="1.9" fill="#d8bc92" />
        </pattern>
        <pattern id="contacts" width="7" height="26" patternUnits="userSpaceOnUse">
          <path d="M1 0V26" stroke="#515052" strokeWidth="5" />
          <path d="M0 0V26" stroke="#d2cdc5" strokeWidth="2" />
        </pattern>
      </defs>
      <rect x="-173" y="-173" width="346" height="346" rx="10" fill="#161619" stroke="url(#steel)" strokeWidth="4"/>
      <rect x="-140" y="-140" width="280" height="280" fill="url(#pins)" />
      {sides.map(angle => (
        <g key={angle} transform={`rotate(${angle})`}>
          <rect x="-135" y="-169" width="270" height="30" fill="url(#contacts)" />
          <path d="M-135 -151H135" stroke="#121213" strokeWidth="5" />
          <circle cx="-154" cy="-154" r="12" fill="url(#steel)" />
          <circle cx="-154" cy="-154" r="7" fill="#161619" />
          <path d="M-158 -154h8m-4 -4v8" stroke="#aaa" strokeWidth="2" />
          {Array.from({ length: 14 }, (_, i) => (
            <g key={i} transform={`translate(${i * 22 - 150} -191)`}>
              <rect width="16" height="11" fill="#080809" stroke="#48484a" />
              <path d="M1 0V10M15 0V10" stroke="url(#steel)" strokeWidth="3" />
              <path d="M3 1H13" stroke="#858587" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function Processor() {
  const stage = useRef<HTMLDivElement>(null);
  const { playing } = useWorkspace();

  useEffect(() => {
    const node = stage.current;
    if (!playing || !node) return;
    const canvas = node.querySelector("canvas");
    const ctx = canvas?.getContext("2d");
    const mobile = matchMedia("(max-width: 800px)");
    let x = 0, y = 0, targetX = 0, targetY = 0, frame = 0, last = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = node.getBoundingClientRect();
      targetX = (e.clientX - box.left) / box.width - .5;
      targetY = (e.clientY - box.top) / box.height - .5;
    };
    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (t - last < (mobile.matches ? 33 : 16)) return;
      last = t;
      x += (targetX - x) * .08;
      y += (targetY - y) * .08;
      const progress = Math.min(1, scrollY / (innerHeight * (mobile.matches ? .52 : .44)));
      node.style.setProperty("--split", String(progress));
      const tilt = 54 + progress * 14 + y * 6;
      const turn = -36 + x * 5 + progress * 21;
      node.style.setProperty("--camera", `rotateX(${tilt}deg) rotateZ(${turn}deg) scale(${1 - progress * .28})`);
      node.style.setProperty("--lift", (progress * 26 + Math.sin(t / 950) * .45) + "cqw");
      node.style.setProperty("--light", Math.round(126 + x * 24 + progress * 30) + "deg");
      if (!ctx || mobile.matches) return;
      ctx.clearRect(0, 0, 800, 800);
      ctx.font = "13px monospace";
      for (let i = 0; i < 85; i++) {
        const a = i * 1.73;
        const r = 260 + (i * 71) % 177;
        const px = 400 + Math.cos(a) * r;
        const py = 400 + Math.sin(a) * r * .74 + Math.sin(t / 1700 + i) * 9;
        const dx = px - 400 - x * 800, dy = py - 400 - y * 800;
        const force = Math.max(0, 1 - Math.hypot(dx, dy) / 145);
        ctx.fillStyle = force || i % 7 === 0 ? "#ff483a" : "#9998";
        ctx.fillText("01+:/<>*"[Math.floor(i + t / 1250) % 8], px + dx * force, py + dy * force);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      node.classList.toggle("live", entry.isIntersecting);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    observer.observe(node);
    window.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      node.classList.remove("live");
      node.removeAttribute("style");
    };
  }, [playing]);

  return (
    <div className="machine" aria-hidden="true" ref={stage}>
      <div className="layer-labels"><span>01 / Heat spreader</span><span>02 / Silicon die</span><span>03 / Socket</span></div>
      {playing && <canvas width="800" height="800" />}
      <div className="assembly">
        <Circuits />
        <div className="socket"><Socket /></div>
        <div className="die"><i /><i /><i /><i /></div>
        <div className="lid">
          <div className="metal">
            <span>SL–01 &nbsp; / &nbsp; PROCESSOR</span>
            <svg viewBox="0 0 64 40"><path fill="#eee" d="M2 10 9 3h23v8H12v5h14l6 6v9l-6 6H2v-8h20v-5H9l-7-7zm34-7h10v26h6v8H36z"/><path fill="#ff382c" d="M55 29h8v8h-8z"/></svg>
            <small>INSIDE THE MACHINE</small>
          </div>
        </div>
      </div>
    </div>
  );
}
