import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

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
import { Particles } from "./components/ui/particles";
import { prefersReducedMotion } from "./utils/motion.js";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function measureFrameBudget() {
  return new Promise((resolve) => {
    const deltas = [];
    let last = performance.now();
    let count = 0;

    const tick = (now) => {
      deltas.push(now - last);
      last = now;
      count += 1;
      if (count < 6) {
        requestAnimationFrame(tick);
      } else {
        const usable = deltas.slice(1);
        const avg = usable.reduce((a, b) => a + b, 0) / usable.length;
        resolve(avg);
      }
    };

    requestAnimationFrame(tick);
  });
}

const App = () => {
  gsap.registerPlugin(ScrollTrigger);

  const sectionRefs = useRef([]);
  const [particlesConfig, setParticlesConfig] = useState(null);

  useEffect(() => {
    const sectionHeadings = document.querySelectorAll(".section-heading");

    if (prefersReducedMotion()) {
      sectionHeadings.forEach((heading) => {
        heading.querySelectorAll(".heading").forEach((individualHeading) => {
          gsap.set(individualHeading, { opacity: 1, y: 0 });
        });
      });
      return;
    }

    const triggers = [];
    sectionHeadings.forEach((heading) => {
      const headings = heading.querySelectorAll(".heading");

      headings.forEach((individualHeading) => {
        triggers.push(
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
          }),
        );
      });
    });

    ScrollTrigger.refresh();

    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;

    const enable = async () => {
      const avgFrameMs = await measureFrameBudget();
      if (cancelled) return;

      const lowPower =
        avgFrameMs > 24 ||
        (typeof navigator.hardwareConcurrency === "number" &&
          navigator.hardwareConcurrency <= 4);

      setParticlesConfig({
        quantity: lowPower ? 80 : 170,
        size: lowPower ? 0.65 : 0.85,
      });
    };

    enable();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="theme-surface relative bg-secondary-100">
      {particlesConfig && (
        <Particles
          className="fixed inset-0 z-0"
          quantity={particlesConfig.quantity}
          ease={80}
          color="#8C8C73"
          size={particlesConfig.size}
        />
      )}
      <div className="relative z-10">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <NavBar sectionRefs={sectionRefs.current} />
        <Hero />
        <main id="main-content" className="px-5 md:px-10 xl:px-20 2xl:px-28">
          <Role forwardedRef={(el) => (sectionRefs.current[0] = el)} />
          <About />
          <Education />
          <WorkExperience forwardedRef={(el) => (sectionRefs.current[1] = el)} />
          <Works forwardedRef={(el) => (sectionRefs.current[2] = el)} />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
