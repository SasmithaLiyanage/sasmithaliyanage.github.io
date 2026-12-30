import { Workspace } from "./Motion";
import { About, Contact, Header, Hero } from "./Sections";
import Projects from "./Artwork";
import Atmosphere from "./Atmosphere";
import Skills from "./Skills";

export default function Home() {
  return (
    <Workspace>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
      </main>
      <Contact />
      <Atmosphere />
    </Workspace>
  );
}
