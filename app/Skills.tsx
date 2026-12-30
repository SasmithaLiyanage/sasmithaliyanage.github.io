"use client";

import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { useWorkspace } from "./Motion";
import PixelBot from "./PixelBot";
import type { IconType } from "react-icons";
import { DiVisualstudio } from "react-icons/di";
import { FaAws, FaJava } from "react-icons/fa";
import { TbBrandCSharp, TbBrandPowershell } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import {
  SiCss, SiDocker, SiDotnet, SiFigma, SiGit, SiGithub, SiHtml5, SiIntellijidea,
  SiJavascript, SiLaravel, SiMongodb, SiMysql, SiPhp, SiPostman, SiPython,
  SiReact, SiSpring, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";
import { toolkit, learning } from "./data";

const icons: Record<typeof toolkit[number][1][number], IconType> = {
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "React": SiReact,
  "HTML": SiHtml5,
  "CSS": SiCss,
  "Tailwind CSS": SiTailwindcss,
  "Java": FaJava,
  "Spring Boot": SiSpring,
  "PHP": SiPhp,
  "Laravel": SiLaravel,
  "Python": SiPython,
  "C#": TbBrandCSharp,
  ".NET": SiDotnet,
  "MySQL": SiMysql,
  "MongoDB": SiMongodb,
  "AWS": FaAws,
  "Docker": SiDocker,
  "Vercel": SiVercel,
  "Git": SiGit,
  "GitHub": SiGithub,
  "PowerShell": TbBrandPowershell,
  "VS Code": VscVscode,
  "Visual Studio": DiVisualstudio,
  "IntelliJ IDEA": SiIntellijidea,
  "Figma": SiFigma,
  "Postman": SiPostman,
};

function focusKey(event: React.KeyboardEvent<HTMLDivElement>) {
  const keys = Array.from(event.currentTarget.querySelectorAll("button"));
  const index = keys.indexOf(event.target as HTMLButtonElement);
  if (index < 0) return;
  const positions: Record<string, number> = {
    ArrowLeft: (index + keys.length - 1) % keys.length,
    ArrowRight: (index + 1) % keys.length,
    Home: 0,
    End: keys.length - 1,
  };
  if (Object.hasOwn(positions, event.key)) {
    event.preventDefault();
    keys[positions[event.key]].focus();
  }
}

export default function Skills() {
  const [tabStops, setTabStops] = useState<string[]>(toolkit.map(([, keys]) => keys[0]));
  const [selected, setSelected] = useState("");
  const [hover, setHover] = useState("");
  const { playing } = useWorkspace();
  const active = hover || selected;
  const group = toolkit.findIndex(([, names]) => names.some(name => name === active));
  return (
    <section id="toolkit" tabIndex={-1} className="wrap chapter">
      <h2 data-reveal=""><small>03</small>Toolkit</h2>
      <LayoutGroup id="keys">
        <div className="keyboard">
          {toolkit.map(([title, names], index) => (
            <div className={"key-row" + (index === group ? " connected" : "")} key={title}>
              <h3>{title}</h3>
              {index === Math.max(0, group) && (
                <motion.div className="cache-slot" layoutId={playing ? "cache" : undefined}
                  transition={{ duration: playing ? .35 : 0, ease: "easeOut" }}>
                  <PixelBot bot="cache" mood={active ? "happy" : "rest"} />
                </motion.div>
              )}
              <div className="keys" role="toolbar" aria-label={title} onKeyDown={focusKey}>
                {names.map(name => {
                  const Icon = icons[name];
                  return (
                    <motion.button key={name} tabIndex={tabStops[index] === name ? 0 : -1} aria-pressed={selected === name} className={name === active ? "lit" : ""}
                      whileHover={playing ? { y: -4 } : {}} whileTap={playing ? { y: 1 } : {}}
                      onPointerEnter={event => { if (event.pointerType === "mouse") setHover(name); }}
                      onPointerLeave={() => setHover("")} onBlur={() => setHover("")}
                      onFocus={() => {
                        setHover(name);
                        setTabStops(current => current.map((key, i) => i === index ? name : key));
                      }}
                      onClick={() => { setHover(""); setSelected(selected === name ? "" : name); }}>
                      <Icon size={23} aria-hidden="true" /><span>{name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </LayoutGroup>
      <div className="learning"><h3>Currently exploring</h3>
        {learning.map(item => <span key={item}>{item}</span>)}
      </div>
    </section>
  );
}
