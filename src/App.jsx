import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { About, Contact, Experience, Footer, Projects, Skills } from "./components/Sections";
import { useReveal } from "./hooks";

export default function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
