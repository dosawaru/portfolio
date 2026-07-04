import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import NavBar from "./components/ui/NavBar";
import Hero from "./components/homepage/Hero";
import Role from "./components/homepage/Role";
import About from "./components/homepage/About";
import Education from "./components/homepage/Education";
import Skills from "./components/homepage/Skills";
import Works from "./components/homepage/Works";
import WorkExperience from "./components/homepage/WorkExperience";
import Contact from "./components/homepage/Contact";
import Footer from "./components/ui/Footer";

import ReactGA from "react-ga4";

const MEASUREMENT_ID = "G-GT7960BTZ5";
ReactGA.initialize(MEASUREMENT_ID);

ReactGA.initialize(MEASUREMENT_ID, { gtagOptions: { debug_mode: true } });

const App = () => {
  gsap.registerPlugin(ScrollTrigger);

  // Refs handed down to sections so the NavBar can react to their scroll position
  const sectionRefs = useRef([]);

  // Fade each section heading up into place as it scrolls into view
  useEffect(() => {
    const sectionHeadings = document.querySelectorAll(".section-heading");
    sectionHeadings.forEach((heading) => {
      const headings = heading.querySelectorAll(".heading");

      headings.forEach((individualHeading) => {
        ScrollTrigger.create({
          trigger: heading,
          start: "top 550px",
          end: "bottom 550px",
          animation: gsap.to(individualHeading, {
            opacity: 1,
            y: 0,
            ease: "power4.out",
            duration: 1,
          }),
          toggleActions: "play none none none",
        });
        ScrollTrigger.refresh();
      });
    });
  }, []);

  return (
    <div className="bg-secondary-100">
      <NavBar sectionRefs={sectionRefs.current} /> <Hero />
      <main className="px-5 md:px-10 xl:px-20 2xl:px-28">
        <Role forwardedRef={(el) => (sectionRefs.current[0] = el)} /> <About />
        <Education />
        <WorkExperience forwardedRef={(el) => (sectionRefs.current[1] = el)} />
        <Works forwardedRef={(el) => (sectionRefs.current[2] = el)} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
