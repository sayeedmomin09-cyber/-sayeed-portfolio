import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Education from "./pages/Education";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Certificates from "./pages/Certificates";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// Components
import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import Footer from "./components/Footer";

// Hooks and animations
import useSmoothScroll from "./hooks/useSmoothScroll";
import { initScrollAnimations } from "./utils/animations";

import "./App.css";

gsap.registerPlugin(useGSAP);

export default function App() {
  const appRef = useRef(null);

  useSmoothScroll();

  useGSAP(() => {
    initScrollAnimations();
  }, { scope: appRef });

  return (
    <div ref={appRef}>

      <Preloader />
      <CustomCursor />

      <main>

        <Home />
        <About />
        <Skills />
        <Education />
        <Projects />
        <Experience />
        <Certificates />
        <Services />
        <Contact />

      </main>

      <Footer />

    </div>
  );
}