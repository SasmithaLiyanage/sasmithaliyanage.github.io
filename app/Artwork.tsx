"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowUpRight, FiCheck, FiCode, FiFolder, FiFile, FiMapPin, FiPlus, FiActivity } from "react-icons/fi";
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
    <>
      <div className="editor">
        <small><FiCode />Structure</small>
        <code>workspace/<br />　src/<br />　　app.ts<br />　README.md</code>
      </div>
      <div className="tree">
        <small>Preview</small>
        <p><FiFolder /> workspace</p>
        <p><FiFolder /> src</p>
        <p><FiFile /> app.ts</p>
        <p><FiFile /> README.md</p>
      </div>
    </>
  );
}

const concepts = [Booking, Order, Schedule, Files];

export default function Projects() {
  const { playing } = useWorkspace();
  const [expanded, setExpanded] = useState("");
  const [inspect, setInspect] = useState("");
  return (
    <section className="wrap chapter" id="work" tabIndex={-1}>
      <h2 data-reveal=""><small>02</small>Selected work</h2>
      <div className="spreads">
        {projects.map(({ id, name, stack, description, detail, url }, index) => {
          const Concept = concepts[index];
          const open = expanded === id;
          return (
            <article key={id} id={id} aria-labelledby={id + "-heading"}
              onPointerEnter={() => setInspect(id)} onPointerLeave={() => setInspect("")}
              onFocus={() => setInspect(id)} onBlur={() => setInspect("")}>
              <div className="spread">
                <figure onPointerUp={event => { if (event.pointerType === "touch") setInspect(id); }}>
                  <Tilt>
                    <div className="art" aria-hidden="true"><Concept /></div>
                  </Tilt>
                  <figcaption>Concept illustration</figcaption>
                </figure>
                <div className="details">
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
                        transition={{ duration: playing ? .32 : 0, ease }}><p>{detail}</p></motion.div>}
                    </AnimatePresence>
                  </div>
                  <div className="project-links">
                    <a href={url} aria-label={"View repository for " + name}>View repository <FiArrowUpRight /></a>
                    <button aria-expanded={open} aria-controls={id + "-more"} onClick={() => setExpanded(open ? "" : id)}>
                      {open ? "Less" : "Details"} <FiPlus />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
