"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiSearch, FiX } from "react-icons/fi";
import { motion } from "motion/react";
import { profile } from "./data";
import { useWorkspace } from "./Motion";
import PixelBot from "./PixelBot";

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    return "Email copied";
  } catch {
    return "Copy failed. Select " + profile.email + " to copy it manually.";
  }
}

export default function Commands() {
  const { playing, closeCommands, toggle } = useWorkspace();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [message, setMessage] = useState("");
  const commands = [
    ["View projects", "#work"], ["About Sasmitha", "#about"], ["View toolkit", "#toolkit"],
    ["Development journey", "#journey"],
    ["Open GitHub", profile.github], ["Open LinkedIn", profile.linkedin],
    ["Copy email", "copy"], ["Go to contact", "#contact"],
    [playing ? "Turn animations off" : "Turn animations on", "toggle"],
  ].filter(([label]) => label.toLowerCase().includes(query.toLowerCase().trim()));

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    element.querySelector("input")?.focus();
    return () => element.close();
  }, []);
  useEffect(() => {
    dialog.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  async function run(action: string) {
    if (action === "copy") return setMessage(await copyEmail());
    dialog.current?.close();
    closeCommands();
    if (action === "toggle") toggle();
    else if (action.startsWith("#")) {
      location.hash = action;
      document.getElementById(action.slice(1))?.focus({ preventScroll: true });
    } else window.open(action, "_blank", "noopener,noreferrer");
  }

  return (
    <dialog ref={dialog} aria-label="Commands" onCancel={closeCommands}
      onClick={event => { if (event.target === dialog.current) closeCommands(); }} data-lenis-prevent="">
      <motion.div initial={playing ? { opacity: 0, y: 10 } : false} animate={{ opacity: 1, y: 0 }}>
        <div className="search">
          <FiSearch />
          <input role="combobox" aria-label="Search commands" aria-controls="choices" aria-expanded="true"
            aria-activedescendant={commands.length ? "option-" + cursor : undefined}
            placeholder="Search commands" value={query} onChange={e => {
              setQuery(e.target.value); setCursor(0); setMessage("");
            }}
            onKeyDown={e => {
              if (!commands.length) return;
              if (e.key === "Enter") { e.preventDefault(); run(commands[cursor][1]); }
              if (["ArrowUp", "ArrowDown"].includes(e.key)) {
                e.preventDefault();
                setCursor((cursor + (e.key === "ArrowUp" ? -1 : 1) + commands.length) % commands.length);
              }
            }} />
          <button aria-label="Close commands" onClick={closeCommands}><FiX /></button>
        </div>
        <div role="listbox" id="choices" aria-label="Commands">
          {commands.map(([label, action], index) => (
            <button role="option" tabIndex={-1} aria-selected={cursor === index} id={"option-" + index} key={action}
              onPointerMove={() => setCursor(index)} onClick={() => run(action)}>
              {label} {action === "copy" ? <FiCopy /> : action === "toggle" ? <FiCheck /> : <FiArrowUpRight />}
            </button>
          ))}
        </div>
        {!commands.length && <p><PixelBot bot="debug" mood="inspect" />No matching commands</p>}
        <div role="status">{message}</div>
      </motion.div>
    </dialog>
  );
}
