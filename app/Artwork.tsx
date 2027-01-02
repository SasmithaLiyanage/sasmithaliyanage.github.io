"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCheck, FiArrowLeft, FiArrowRight, FiMapPin, FiPlus, FiActivity } from "react-icons/fi";
import { projects } from "./data";
import { Tilt, useWorkspace, ease } from "./Motion";
import PixelBot from "./PixelBot";

function Booking() {
  return (
    <>
      <div className="ticket">
        <small><FiMapPin />CeylonAdvisor</small>
        <strong>Find a stay</strong>
        <div>Galle, Sri Lanka</div>
        <span>Check in &nbsp; → &nbsp; Check out</span>
        <b>Search</b>
      </div>
      <div className="confirmation">
        <FiCheck /> Booking confirmed
      </div>
    </>
  );
}

function Order() {
  return (
    <>
      <div className="print"><span>Studio<br />Order</span><i /></div>
      <div className="receipt">
        <small>DESIGN AGENCY</small>
        <strong>Checkout</strong>
        <p>Brand identity</p><p>Print design</p>
        <div />
      </div>
    </>
  );
}

function Schedule() {
  return (
    <>
      <div className="calendar">
        <small><FiActivity />Training schedule</small>
        <strong>This week</strong>
        <div>{Array.from("MTWTFSS").map((day, i) => <span key={i}>{day}</span>)}</div>
      </div>
      <div className="sessions"><span>Strength</span><span>Cardio</span><span>Mobility</span></div>
    </>
  );
}

function Files() {
  return (
    <Image src="/hierarchy.png" alt="" width={1426} height={782} />
  );
}

const flows = [
  "React booking form → Spring Boot API → MongoDB reservation",
  "React order entry → checkout → monthly revenue view",
  "Member registration → PHP membership logic → MySQL records",
  "WinUI 3 editor → C# tree preview → file system or README",
];

const concepts = [Booking, Order, Schedule, Files];

export default function Projects() {
  const { playing } = useWorkspace();
  const [expanded, setExpanded] = useState("");
  const [inspect, setInspect] = useState("");
  const [current, setCurrent] = useState(0);
  const gallery = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const jump = () => {
      const index = projects.findIndex(project => "#" + project.id === location.hash);
      if (index >= 0) setCurrent(index);
    };
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  function step(direction: number) {
    setCurrent(index => (index + direction + projects.length) % projects.length);
    setExpanded("");
  }
  return (
    <section className="wrap chapter" id="work" tabIndex={-1}>
      <div className="gallery-heading">
        <h2 data-reveal=""><small>03</small>Selected work</h2>
        <div className="flex gap-2">
          <button className="icon" aria-label="Previous project" onClick={() => step(-1)}><FiArrowLeft /></button>
          <button className="icon" aria-label="Next project" onClick={() => step(1)}><FiArrowRight /></button>
        </div>
      </div>
      <div className="filmstrip" ref={gallery} role="group" aria-label="Choose project"
        onKeyDown={e => {
          if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
          const next = (current + (e.key === "ArrowLeft" ? -1 : 1) + projects.length) % projects.length;
          setCurrent(next);
          gallery.current?.querySelectorAll("button")[next].focus();
        }}>
        {projects.map(({ id, name }, index) =>
          <button key={id} aria-pressed={current === index} onClick={() => setCurrent(index)}>0{index + 1} / {name}</button>)}
      </div>
      <div className="spreads" aria-live="polite">
        {projects.map(({ id, name, stack, description, detail, url }, index) => {
          const Concept = concepts[index];
          const open = expanded === id;
          return (
            <article hidden={current !== index} key={id} id={id} aria-labelledby={id + "-heading"}
              onPointerEnter={() => setInspect(id)} onPointerLeave={() => setInspect("")}
              onFocus={() => setInspect(id)} onBlur={() => setInspect("")}>
              <motion.div key={String(current === index)} className="spread" initial={playing && current === index ? { opacity: .3, y: 22 } : false}
                animate={{ opacity: 1, y: 0 }} transition={{ duration: playing ? .5 : 0, ease }}>
                <motion.figure
                  initial={playing && current === index ? { clipPath: "inset(10% 42%)", scale: .92 } : false}
                  animate={{ clipPath: "inset(0% 0%)", scale: 1 }}
                  transition={{ duration: playing ? .62 : 0, ease }}
                  onPointerUp={event => { if (event.pointerType === "touch") setInspect(id); }}>
                  <Tilt>
                    <div className="art" aria-hidden="true"><Concept /></div>
                  </Tilt>
                  <figcaption>{index === 3 ? "Application screenshot" : "Interface concept"}</figcaption>
                </motion.figure>
                <motion.div className="details"
                  initial={playing && current === index ? { x: 20, opacity: 0 } : false}
                  animate={{ x: 0, opacity: 1 }} transition={{ duration: playing ? .48 : 0, ease }}>
                  <div className="project-index">
                    <span>0{index + 1} / 04</span>
                    <PixelBot bot="debug" mood={open ? "happy" : inspect === id ? "inspect" : ""} />
                  </div>
                  <h3 id={id + "-heading"}>{name}</h3>
                  <p>{description}</p>
                  <div className="stack">{stack.join(" · ")}</div>
                  <div id={id + "-more"}>
                    <AnimatePresence initial={false}>
                      {open && <motion.div key={id} className="more" initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: playing ? .32 : 0, ease }}><p>{detail}</p><p className="flow">{flows[index]}</p></motion.div>}
                    </AnimatePresence>
                  </div>
                  <div className="project-links">
                    <a href={url} aria-label={"View repository for " + name}>View repository <FiArrowUpRight /></a>
                    <button aria-expanded={open} aria-controls={id + "-more"} onClick={() => setExpanded(open ? "" : id)}>
                      {open ? "Less" : "Details"} <FiPlus />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
