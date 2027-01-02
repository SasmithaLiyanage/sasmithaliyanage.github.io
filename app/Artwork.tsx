"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCheck, FiArrowLeft, FiArrowRight, FiMapPin, FiPlus, FiActivity, FiLock, FiCoffee, FiBookOpen, FiClock, FiRadio } from "react-icons/fi";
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

function Maths() {
  return (
    <>
      <div className="lesson">
        <small><FiBookOpen /> Maths LMS / Grade 10</small>
        <strong>Quadratic graphs</strong>
        <svg viewBox="0 0 240 114" fill="none">
          <path d="M0 84H240M120 0V114" stroke="#ffffff85" />
          <path d="M26 5 Q120 195 214 5" stroke="#bef68f" strokeWidth="3" />
          <circle cx="120" cy="100" r="4" fill="white" />
          <text x="144" y="33" fill="white" fontSize="14">y = x² − 1</text>
        </svg>
      </div>
      <div className="lesson-note">▶ &nbsp; Join live lesson</div>
    </>
  );
}

function Cafe() {
  return (
    <div className="mock cafe">
      <small><FiCoffee /> CafeBrew / Counter 01</small>
      <strong>Current order</strong>
      <p>Flat white <b>× 2</b></p><p>Almond croissant <b>× 1</b></p>
      <div>Checkout →</div>
    </div>
  );
}

function Shifts() {
  return (
    <div className="mock shifts">
      <small><FiClock /> shiftNet / Schedule</small>
      <strong>Upcoming shifts</strong>
      <p>Mon <b>08:00 – 12:00</b></p><p>Wed <b>14:00 – 18:00</b></p>
      <p>Fri <b>09:00 – 13:00</b></p>
    </div>
  );
}

function Signal() {
  return (
    <div className="mock radio">
      <small><FiRadio /> SIGNAL 70 / ON AIR</small>
      <strong>Idea broadcast</strong>
      <svg viewBox="0 0 300 70">
        {Array.from({ length: 75 }, (_, i) => {
          const height = Math.round(5 + 58 * Math.abs(Math.sin(i * .27) * Math.cos(i * 1.8)));
          return <rect key={i} x={i * 4} y={(70 - height) / 2} width="2" height={height} fill="currentColor" />;
        })}
      </svg>
      <small>01 / PROPOSALS &nbsp; ↑ VOTE</small>
    </div>
  );
}

function Institute() {
  return (
    <div className="mock institute">
      <small>Institute / Overview</small>
      <strong>Enrolment</strong>
      <div className="bars">{[32, 60, 44, 68, 55, 78, 89, 75, 100].map(h =>
        <i key={h} style={{ height: h + "%" }} />)}</div>
    </div>
  );
}

function Devos() {
  return (
    <div className="mock devos">
      <small>Devos <FiArrowUpRight /></small>
      <strong>Software<br />solutions.</strong>
      <small>Explore services →</small>
    </div>
  );
}

const concepts = {
  ceylonadvisor: Booking,
  "maths-lms": Maths,
  "cafe-pos": Cafe,
  shiftnet: Shifts,
  "signal-70": Signal,
  "institute-platform": Institute,
  devos: Devos,
  "pos-system": Order,
  "gym-management-system": Schedule,
  "file-hierarchy": Files,
};

export default function Projects() {
  const { playing } = useWorkspace();
  const [expanded, setExpanded] = useState("");
  const [inspect, setInspect] = useState("");
  const [current, setCurrent] = useState(0);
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
        <div className="flex gap-2" role="group" aria-label="Project navigation"
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }}>
          <button className="icon" aria-label="Previous project" onClick={() => step(-1)}><FiArrowLeft /></button>
          <button className="icon" aria-label="Next project" onClick={() => step(1)}><FiArrowRight /></button>
        </div>
      </div>
      <div className="spreads" aria-live="polite">
        {projects.map((project, index) => {
          const { id, name, stack, description, detail, flow } = project;
          const Concept = concepts[id];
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
                  <figcaption>{id === "file-hierarchy" ? "Application screenshot" : "Interface concept"}</figcaption>
                </motion.figure>
                <motion.div className="details"
                  initial={playing && current === index ? { x: 20, opacity: 0 } : false}
                  animate={{ x: 0, opacity: 1 }} transition={{ duration: playing ? .48 : 0, ease }}>
                  <div className="project-index">
                    <span>{String(index + 1).padStart(2, "0")} / {projects.length}</span>
                    <PixelBot bot="debug" mood={open ? "happy" : inspect === id ? "inspect" : ""} />
                  </div>
                  <h3 id={id + "-heading"}>{name}</h3>
                  <p>{description}</p>
                  <div className="stack">{stack.join(" · ")}</div>
                  <div id={id + "-more"}>
                    <AnimatePresence initial={false}>
                      {open && <motion.div key={id} className="more" initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: playing ? .32 : 0, ease }}><p>{detail}</p><p className="flow">{flow}</p></motion.div>}
                    </AnimatePresence>
                  </div>
                  <div className="project-links">
                    {"url" in project ? (
                      <a href={project.url} aria-label={"View repository for " + name}>View repository <FiArrowUpRight /></a>
                    ) : (
                      <span className="private-label"><FiLock aria-hidden="true" />Private repository</span>
                    )}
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
