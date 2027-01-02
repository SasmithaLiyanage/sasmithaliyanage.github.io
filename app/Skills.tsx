"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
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
import { toolkit } from "./data";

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

type Technology = keyof typeof icons;
const colors: Record<Technology, string> = {
  JavaScript: "#ebc624", TypeScript: "#3178c6", React: "#17b7df", HTML: "#e34f26",
  CSS: "#7554cd", "Tailwind CSS": "#0eb6cb", Java: "#e24a32", "Spring Boot": "#6bb434",
  PHP: "#848ac0", Laravel: "#ff4133", Python: "#387ab4", "C#": "#a257d4",
  ".NET": "#8655e9", MySQL: "#3189ae", MongoDB: "#39ad5b", AWS: "#ef9900",
  Docker: "#2496ed", Git: "#f05032", GitHub: "currentColor", PowerShell: "#3684d8",
  Vercel: "currentColor", "VS Code": "#139ce5", "Visual Studio": "#9562ce",
  "IntelliJ IDEA": "currentColor", Figma: "#ad60fc", Postman: "#ff6c37",
};

const all = toolkit.flatMap(([, names]) => [...names]);
const rows = [0, 1, 2].map(offset => all.filter((_, i) => i % 3 === offset));

function Logo({ name }: { name: Technology }) {
  const Icon = icons[name];
  return <span className="tech-logo"><Icon aria-hidden="true" color={colors[name]} />{name}</span>;
}

export default function Skills() {
  const { playing } = useWorkspace();
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section);

  return (
    <section id="toolkit" ref={section} tabIndex={-1} className="wrap chapter">
      <div className="tech-heading" data-reveal="">
        <h2><small>02</small>Technology stack</h2>
        <PixelBot bot="cache" mood={playing ? "happy" : "rest"} />
      </div>
      <div className={playing ? "tech-list sr-only" : "tech-list"}>
        {toolkit.map(([title, names]) => (
          <div className="tech-group" key={title}>
            <h3>{title}</h3>
            <ul>{names.map(name => <li key={name}><Logo name={name} /></li>)}</ul>
          </div>
        ))}
      </div>
      {playing && (
        <div className={visible ? "ticker running" : "ticker"} aria-hidden="true">
          {rows.map((names, i) => (
            <div className="ticker-row" key={i}>
              {[0, 1, 2].map(copy => (
                <div className="ticker-copy" key={copy}>
                  {names.map(name => <Logo name={name} key={name} />)}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
