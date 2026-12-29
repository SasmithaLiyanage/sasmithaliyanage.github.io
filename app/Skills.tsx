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
import { RevealList } from "./Motion";

const groups: { title: string; tools: [string, IconType, string][] }[] = [
  {
    title: "Frontend",
    tools: [
      ["JavaScript", SiJavascript, "#f7df1e"],
      ["TypeScript", SiTypescript, "#60a5fa"],
      ["React", SiReact, "#61dafb"],
      ["HTML", SiHtml5, "#ff7954"],
      ["CSS", SiCss, "#75aaff"],
      ["Tailwind CSS", SiTailwindcss, "#38bdf8"],
    ],
  },
  {
    title: "Backend & data",
    tools: [
      ["Java", FaJava, "#ff966a"],
      ["Spring", SiSpring, "#84cc5e"],
      ["PHP", SiPhp, "#a6aff1"],
      ["Laravel", SiLaravel, "#ff6359"],
      ["Python", SiPython, "#ffe080"],
      ["C#", TbBrandCSharp, "#c596ff"],
      [".NET", SiDotnet, "#b598ff"],
      ["MySQL", SiMysql, "#77c4e5"],
      ["MongoDB", SiMongodb, "#65d279"],
    ],
  },
  {
    title: "Cloud & workflow",
    tools: [
      ["AWS", FaAws, "#ffb14a"],
      ["Docker", SiDocker, "#59acfc"],
      ["Vercel", SiVercel, "white"],
      ["Git", SiGit, "#ff7457"],
      ["GitHub", SiGithub, "white"],
      ["PowerShell", TbBrandPowershell, "#6dacf8"],
    ],
  },
  {
    title: "Tools & design",
    tools: [
      ["VS Code", VscVscode, "#57b8ff"],
      ["Visual Studio", DiVisualstudio, "#bc99ff"],
      ["IntelliJ IDEA", SiIntellijidea, "#ff79ab"],
      ["Figma", SiFigma, "#bc9bff"],
      ["Postman", SiPostman, "#ff855c"],
    ],
  },
];

const interests = [
  ["Cloud engineering", "I’m learning how to host an application, choose cloud services and keep it reliable as traffic grows."],
  ["Machine learning", "I use Python to prepare data, train and evaluate models, and try out ideas for small AI applications."],
  ["DevOps", "I’m exploring how Git workflows, Docker containers and CI/CD pipelines can take a change from a commit to a running application."],
];

export default function Skills() {
  return (
    <section id="skills" className="chapter">
      <h2>Tech stack</h2>
      {groups.map(({ title, tools }) => (
        <div key={title} className="tool-group">
          <h3>{title}</h3>
          <RevealList className="tools">
            {tools.map(([name, Icon, color]) => (
              <li key={name}>
                <Icon size={25} color={color} aria-hidden="true" />
                {name}
              </li>
            ))}
          </RevealList>
        </div>
      ))}
      <h2>What I’m learning</h2>
      <RevealList className="interests">
        {interests.map(([title, description], index) => (
          <li key={title}>
            <span aria-hidden="true" className="eyebrow">0{index + 1}</span>
            <h3>{title}</h3>
            <p className="copy">{description}</p>
          </li>
        ))}
      </RevealList>
    </section>
  );
}
