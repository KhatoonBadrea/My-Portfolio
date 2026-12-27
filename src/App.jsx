import Navbar from "./components/layout/Navbar/Navbar";
import Hero from "./components/sections/hero/Hero";
import CircuitCursorTrail from "./components/sections/cursor-trail/CircuitCursorTrail";
import About from "./components/sections/About/About";
import Projects from "./components/sections/Projects/Projects";
import TechnicalSkills from "./components/sections/Skills/TechnicalSkills";
import Experience from "./components/sections/Experience/Experience";
import Certificates from "./components/sections/Certificates/Certificates";
import Recommendations from "./components/sections/Recommendations/Recommendations";
import Contact from "./components/sections/Contact/Contact";
import Footer from "./components/layout/Footer/Footer";
import useScrollReveal from "./hooks/useScrollReveal";

export default function App() {
  useScrollReveal();

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <CircuitCursorTrail />
        <About />
        <Projects />
        <TechnicalSkills />
        <Experience />
        <Certificates />
        <Recommendations />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
