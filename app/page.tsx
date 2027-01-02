import { Workspace } from "./Motion";
import { About, Contact, Header, Hero, Journey } from "./Sections";
import Projects from "./Artwork";
import Skills from "./Skills";

export default function Home() {
  return (
    <Workspace>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
      </main>
      <Contact />
    </Workspace>
  );
}
