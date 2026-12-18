import { MotionConfig } from "framer-motion";
import About from "./components/About";
import Background from "./components/Background";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";

const App = () => (
  <MotionConfig reducedMotion="user">
    <a
      href="#about"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950"
    >
      Skip to content
    </a>
    <Background />
    <NavBar />
    <main className="overflow-x-clip px-5 sm:px-8">
      <Hero />
      <About />
      <Technologies />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  </MotionConfig>
);

export default App;
