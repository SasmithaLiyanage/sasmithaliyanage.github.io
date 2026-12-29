import Skills from "./Skills";
import { ProjectPoster, ReadingProgress } from "./Motion";
import Sky from "./Sky";
import Image from "next/image";
import summit from "../public/summit.png";

const github = "https://github.com/SasmithaLiyanage";
const email = "sasmithaliyanage@gmail.com";
const socials = [
  {
    label: "GitHub",
    href: github,
    path: "M12 1C5.92 1 1 5.92 1 12c0 4.86 3.15 8.98 7.52 10.44.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.51 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91.71.77 1.13 1.75 1.13 2.95 0 4.23-2.57 5.16-5.02 5.43.4.35.75 1.02.75 2.06v3c0 .29.2.64.76.53A11 11 0 0 0 12 1Z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sasmitha-liyanage-a58068202",
    path: "M3.5 2h17A1.5 1.5 0 0122 3.5v17a1.5 1.5 0 01-1.5 1.5h-17A1.5 1.5 0 012 20.5v-17A1.5 1.5 0 013.5 2ZM5 9v10h3V9zm1.5-5a1.76 1.76 0 100 3.52A1.76 1.76 0 006.5 4ZM10 9v10h3v-5.2c0-2.8 3.3-3.1 3.3 0V19h3v-6.3c0-4.4-4.7-4.9-6.3-2.5V9Z",
  },
  { label: "Email", href: `mailto:${email}`, path: "M1 4h22v16H1ZM3 8v10h18V8l-9 6ZM4 6l8 5.5L20 6Z" },
];

const projects = [
  {
    name: "CeylonAdvisor",
    slug: "ceylonadvisor",
    stack: "Spring Boot / JavaScript",
    description: "Travelers can find and book stays while property owners manage listings from a dedicated dashboard.",
    art: "M10 75 40 34l17 24 11-14 23 31ZM30 48l10 5 10-5M59 30a10 10 0 1 0 20 0 10 10 0 1 0-20 0Z",
  },
  {
    name: "Agency POS",
    slug: "pos-system",
    stack: "JavaScript",
    description: "A point-of-sale system for a graphic design agency to track client orders, manage projects and review monthly revenue.",
    art: "M27 15h46v70l-12-7-11 7-11-7-12 7ZM37 30h26M37 42h26M37 60h9M55 60h8",
  },
  {
    name: "Gym Management System",
    slug: "gym-management-system",
    stack: "PHP",
    description: "A web app that brings member registration, trainer assignments and workout schedules together for gym staff.",
    art: "M21 32h12v36H21zM67 32h12v36H67zM33 46h34v8H33zM12 40h9v20h-9zM79 40h9v20h-9z",
  },
];

function Arrow({ angle = 0 }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path transform={`rotate(${angle} 12 12)`} d="M5 19 19 5M5 5h14v14" />
    </svg>
  );
}

function SocialLinks() {
  return (
    <div className="flex gap-1 sm:gap-3">
      {socials.map(({ label, href, path }) => (
        <a key={label} href={href} aria-label={label} className="grid size-11 place-items-center">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d={path} />
          </svg>
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <ReadingProgress />
      <section id="home" className="hero relative isolate overflow-hidden">
        <Image className="landscape" src={summit} alt="" fill preload sizes="100vw" quality={75} />
        <Sky />
        <div className="sky" aria-hidden="true"><i /><i /></div>
        <header className="flex items-center justify-between">
          <a href="#home" aria-label="Sasmitha Liyanage home" className="grid h-11 place-items-center">
            <Image width={49} height={30} src="/icon.svg" alt="" />
          </a>
          <nav aria-label="Main" className="flex items-center gap-5 sm:gap-11">
            <a href="#home" aria-current="page" className="hidden sm:flex">Home</a>
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
          </nav>
          <a href="#contact" className="pill">Let’s talk <Arrow /></a>
        </header>

        <div className="intro text-center">
          <p className="eyebrow flex items-center justify-center gap-4">Full Stack Developer</p>
          <h1><span>Sasmitha</span> <span>Liyanage</span></h1>
          <p className="subtitle">Computer Science Undergraduate <span>based in Sri Lanka</span></p>
        </div>

        <div className="hero-bottom flex items-center justify-between">
          <a href="#work" className="flex items-center gap-3">
            <span className="circle"><Arrow angle={135} /></span>
            <span className="hidden sm:inline">Scroll to explore</span>
            <span className="sm:hidden">Explore</span>
          </a>
          <SocialLinks />
        </div>
      </section>

      <section id="work" className="chapter">
        <h2>Selected work</h2>
        {projects.map(({ name, slug, stack, description, art }, index) => (
          <article key={slug}>
            <ProjectPoster art={art} />
            <div className="details">
              <p className="eyebrow">0{index + 1} &nbsp; / &nbsp; {stack}</p>
              <h3>{name}</h3>
              <p className="copy">{description}</p>
              <a className="pill" href={`${github}/${slug}`}>View on GitHub <Arrow /></a>
            </div>
          </article>
        ))}
      </section>

      <section id="about" className="chapter grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2>About me</h2>
        <div>
          <p className="bio">I’m Sasmitha, a BSc (Hons) Computer Science undergraduate in Sri Lanka. I build web applications, from the screens people use to the systems behind them.</p>
          <p className="copy mt-7">I like starting with a task someone needs to finish. For CeylonAdvisor, that meant thinking through both sides of a booking, from a traveler finding a stay to an owner managing a listing.</p>
          <p className="copy mt-5">I learn by building, testing and documenting each project. My goal is to make the interface easy to follow and the backend reliable enough to support it.</p>
          <a className="pill mt-8" href="https://holopin.io/@sasmithaliyanage">View my badges <Arrow /></a>
        </div>
      </section>

      <Skills />

      <footer id="contact" className="text-center">
        <h2>Let’s talk</h2>
        <a className="inline-flex min-h-11 items-center gap-2" href={`mailto:${email}`}>{email} <Arrow /></a>
        <div className="flex items-center justify-between mt-24">
          <SocialLinks />
          <a className="flex min-h-11 items-center gap-2" href="#home">Back to top <Arrow angle={-45} /></a>
        </div>
      </footer>
    </main>
  );
}
