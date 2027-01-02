"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { useWorkspace } from "./Motion";

export type Bot = "byte" | "debug" | "cache" | "ping";

export default function PixelBot({ bot, mood = "" }: { bot: Bot; mood?: string }) {
  const host = useRef<HTMLSpanElement>(null);
  const visible = useInView(host);
  const { playing } = useWorkspace();
  const awake = visible && playing;
  useEffect(() => {
    if (!awake || bot !== "byte" || !matchMedia("(pointer:fine)").matches) return;
    const node = host.current!;
    function look(event: PointerEvent) {
      const bounds = node.getBoundingClientRect();
      node.classList.toggle("near", Math.hypot(event.clientX - bounds.left - bounds.width / 2, event.clientY - bounds.top - bounds.height / 2) < 105);
      node.style.setProperty("--look", Math.sign(event.clientX - bounds.left - bounds.width / 2) + "px");
    }
    window.addEventListener("pointermove", look);
    return () => {
      window.removeEventListener("pointermove", look);
      node.classList.remove("near");
      node.style.removeProperty("--look");
    };
  }, [awake, bot]);

  return (
    <span ref={host} aria-hidden="true" className={["bot", bot, mood, awake && "awake"].filter(Boolean).join(" ")}>
      <svg viewBox="0 0 32 30" fill="currentColor" shapeRendering="crispEdges">
        <g className="robot">
          {bot === "byte" && <g className="parcel">
            <rect x="-9" y="13" width="14" height="9" fill="#181819" stroke="#aaa" />
            <path d="M-5 16l-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" fill="none" stroke="white" />
          </g>}
          {bot === "byte" && <path d="M14 8V5h-2V2h5v3h-1v3zM2 12h3v6H2zM26 12h3v6h-3z" />}
          {bot === "debug" && <path d="M7 8V4H5V2h4v4h12V2h4v2h-2v4M3 10h24v9H3z" />}
          {bot === "cache" && <path d="M11 9V6H8V3h5v2h2v1h1V4h3V2h5v4h-3v2h-4v2z" />}
          {bot === "ping" && <path d="M8 9V2h3v2h3v4h4V4h3V2h3v7M2 11h5v8H2zM25 11h5v8h-5z" />}
          <path d={bot === "cache" ? "M7 8h18v15H7z" : "M7 7h17v2h2v11h-3v3H8v-3H5V9h2z"} />
          <path d="M8 9h15v1H8z" fill="#fff" opacity=".6" />
          <path d="M9 11h13v1h1v6h-1v1H9v-1H8v-6h1z" fill="#151923" />
          {bot === "debug" && <path d="M9 12h6v1h1v-1h6v6h-6v-4h-1v4H9z" fill="#1451a0"/>}
          <g className="eyes" fill={bot === "debug" ? "#a9faff" : "white"}>
            <path d={mood === "happy" ? "M10 16v-2h1v-1h2v1h1v2h-1v-1h-2v1zm7 0v-2h1v-1h2v1h1v2h-1v-1h-2v1z" : "M11 13h2v4h-2zm7 0h2v4h-2z"} />
          </g>
          <path className="feet" d="M10 22h3v5H8v-2h2zm8 0h3v3h2v2h-5z" />
          <path d="M5 19h2v5H3v-3h2z" />
          <path className="hand" d="M24 19h3v-2h3v5h-6z" />
          {bot === "debug" && <g fill="#23334d"><path d="M11 19h18l-2 8H6v-2h6z"/><path fill="#b4daff" d="M19 22h3v2h-3z"/></g>}
          {bot === "cache" && <path fill="#a93229" d="M20 20h5v5h-5zm6 0h5v5h-5zm-2-6h5v5h-5z"/>}
          {bot === "ping" && <g><path d="M16 18h15v10H16z" fill="#473476"/><path d="M17 19h13v8H17z" fill="white"/><path d="m17 19 6.5 5 6.5-5" fill="none" stroke="#7056c0"/></g>}
        </g>
        {bot === "debug" && mood && <path fill="#eee" d={mood === "happy" ? "M24 4h2v2h2V4h2V2h2v3h-2v2h-2v2h-2V7h-2z" : "M25 1h6v4h-2v2h-2V4h2V3h-4zm2 7h2v2h-2z"}/>}
        {bot === "ping" && mood === "happy" && <path className="heart" fill="#ec4772" d="M0 2h2V0h2v2h2V0h2v2h2v3H8v2H6v2H4V7H2V5H0z" />}
      </svg>
    </span>
  );
}
