"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowDown, FiArrowUpRight, FiArrowUp, FiCheck, FiCopy, FiMapPin, FiMenu, FiMoon, FiSun, FiPause, FiPlay, FiX } from "react-icons/fi";

import { SiGithub } from "react-icons/si";
import { PiGraduationCap } from "react-icons/pi";
import { architecture, learning, navigation, profile } from "./data";
import { ease, useWorkspace } from "./Motion";
import Processor from "./Processor";
import PixelBot from "./PixelBot";

import Commands, { copyEmail } from "./Commands";

function ThemeSwitch() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch {}
  }

  return (
    <button className="icon theme-switch" onClick={toggleTheme}>
      <span className="to-light"><FiSun /><span className="sr-only">Switch to light mode</span></span>
      <span className="to-dark"><FiMoon /><span className="sr-only">Switch to dark mode</span></span>
    </button>
  );
}

export function Header() {
  const { playing, section, commands, openCommands } = useWorkspace();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function close(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target) && !trigger.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between">
          <a href="#top" aria-label={profile.name + " home"}><Image src="/icon.svg" width={52} height={34} alt="" preload /></a>
          <motion.nav ref={nav} id="navigation" aria-label="Main" className={open ? "open" : ""}
            initial={false} animate={open && playing ? { y: [-10, 0], opacity: [0, 1] } : { y: 0, opacity: 1 }}
            transition={{ duration: playing ? .3 : 0, ease }}>
            {navigation.map(label => {
              const id = label.toLowerCase();
              const active = section === id;
              return <a key={id} href={"#" + id} aria-current={active ? "location" : undefined} onClick={() => setOpen(false)}>
                {label}{active && <motion.i layoutId={playing ? "nav" : undefined} />}
              </a>;
            })}
            <button className="menu-command" onClick={() => { setOpen(false); openCommands(); }}>Commands</button>
          </motion.nav>
          <div className="header-actions">
            <a className="icon" href={profile.github} aria-label="GitHub"><SiGithub /></a>
            <ThemeSwitch />
            <a className="solid" href="#contact">Let’s talk <FiArrowUpRight /></a>
            <button className="menu icon" ref={trigger} aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>
      {commands && <Commands />}
    </>
  );
}

export function Hero() {
  const { playing, openCommands, toggle } = useWorkspace();
  const [wave, setWave] = useState(false);
  useEffect(() => {
    if (!wave) return;
    const timer = setTimeout(() => setWave(false), 1600);
    return () => clearTimeout(timer);
  }, [wave]);
  return (
    <section className="hero" id="home">
      <div className="sticky-camera">
        <div className="wrap stage">
          <Processor />
          <div className="identity">
            <div className="status"><i /><span className="boot-state">System online</span> <span>/</span> LK</div>
            <h1 aria-label={profile.name}>
              {profile.name.split(" ").map((part, i) => <span key={part}><span>{part}{i ? <b>.</b> : " "}</span></span>)}
            </h1>
            <p className="role"><span aria-hidden="true">&gt;_</span> {profile.role}</p>
            <p className="tagline">{profile.intro}</p>
            <div className="actions">
              <a className="solid" href="#work">View my work <FiArrowDown /></a>
              <a className="outline" href={profile.github}><SiGithub /> GitHub <FiArrowUpRight /></a>
            </div>
          </div>
          <div className="hero-foot">
            <a href="#about"><FiArrowDown />Scroll to explore</a>
            <div className="track">
              <button className="byte-seat" aria-label="Wave to Byte" onClick={() => setWave(true)}>
                <PixelBot bot="byte" mood={wave ? "happy" : ""} />
              </button>
            </div>
            <button className="commands" aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K" onClick={openCommands}>Commands <kbd>Ctrl K</kbd></button>
            <button className="icon" aria-label="Play animations" aria-pressed={playing} onClick={toggle}>{playing ? <FiPause /> : <FiPlay />}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="wrap chapter" id="journey" tabIndex={-1}>
      <h2 data-reveal=""><small>04</small>Development journey</h2>
      <div className="journey-lines">
        <p><span>Study</span>Computer Science &amp; Software Engineering</p>
        <p><span>Building</span>Full-stack applications and developer tools</p>
        <p><span>Exploring</span>{learning.join(" · ")}</p>
      </div>
    </section>
  );
}

export function About() {
  const { playing } = useWorkspace();
  const [active, select] = useState(0);
  return (
    <section id="about" tabIndex={-1} className="wrap chapter about">
      <div data-reveal="">
        <h2><small>01</small>About me</h2>
        <div className="picture flex items-center gap-5">
          <Image src="/portrait.jpeg" alt={profile.name} width={92} height={92} />
          <div className="facts"><span><PiGraduationCap />{profile.study}</span><span><FiMapPin />{profile.location}</span></div>
        </div>
        <p>{profile.bio}</p>
        <strong>{profile.motto}</strong>
      </div>
      <div className="architecture">
        <h3>System architecture / CeylonAdvisor</h3>
        <div className="diagram">
          <svg viewBox="0 0 360 230" aria-hidden="true">
            {architecture.map(([title], i) => <g key={title} transform={`translate(0 ${i * 64})`}>
              <path d="M114 50H230l15 -15h35" fill="none" stroke={i === active ? "#ff4538" : "#999999"} strokeDasharray="3 3" />
            </g>)}
            {[2, 1, 0].map(i => <g key={i} transform={`translate(24 ${i * 64 + 3})`}>
              <path d="M0 38l83 38 83-38v12L83 90 0 50Z" fill={i === active ? "#ff4538" : "#181818"} stroke="#777777"/>
              <path d="M0 38 83 0l83 38-83 38Z" fill={i === active ? "#432322" : "#252525"} stroke="#777777"/>
              <path d="m41 38 42-19 42 19-42 19Z" fill={i === active ? "#ff4538" : "#454545"} />
              <path d="M83 76v13M10 50l20 9" stroke="white" strokeWidth="2" />
            </g>)}
            <motion.rect x="101" width="12" height="12" rx="2" fill="#ff4538" stroke="white" initial={false}
              animate={{ y: 35 + active * 64 }} transition={{ duration: playing ? .55 : 0, ease }} />
          </svg>
          {architecture.map(([title], i) => <button key={title} style={{ top: (i * 64 + 41) / 2.3 + "%" }}
            onClick={() => select(i)} onPointerEnter={e => { if (e.pointerType === "mouse") select(i); }}
            onFocus={() => select(i)} aria-pressed={i === active}>{title}</button>)}
        </div>
        <p aria-live="polite">{architecture[active][1]}</p>
      </div>
    </section>
  );
}

export function Contact() {
  const { toggle, playing } = useWorkspace();
  const [message, setMessage] = useState("");
  const copied = message === "Email copied";
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 4000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <footer id="contact" tabIndex={-1}>

      <div className="wrap">
        <div className="ending">
          <p className="terminal">&gt;_ Communication terminal</p>
          <PixelBot bot="ping" mood={copied ? "happy" : ""} />
          <h2>{profile.contact}<b>.</b></h2>
          <div className="email">
            <a href={"mailto:" + profile.email}>{profile.email}</a>
            <button className="icon" aria-label="Copy email address" onClick={async () => setMessage(await copyEmail())}>
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
          <div role="status">
            <AnimatePresence>{message && <motion.span initial={playing ? { y: 5, opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: playing ? .2 : 0 }}>{message}</motion.span>}</AnimatePresence>
          </div>
        </div>
        <div className="links">
          <a href={profile.github}>GitHub <FiArrowUpRight /></a>
          <a href={profile.linkedin}>LinkedIn <FiArrowUpRight /></a>
          <a href={profile.holopin}>Holopin <FiArrowUpRight /></a>
          <button aria-pressed={playing} aria-label="Animations" onClick={toggle}>
            {playing ? <FiPause /> : <FiPlay />}Motion {playing ? "on" : "off"}
          </button>
          <a href="#top">Back to top <FiArrowUp /></a>
        </div>
      </div>
    </footer>
  );
}
