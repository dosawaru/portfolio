import { gsap } from "gsap";
import { useRef, useLayoutEffect, useState } from "react";
import EmailButton from "../ui/EmailButton";
import { Particles } from "@/components/ui/particles";
import { ReactTyped } from "react-typed";
import star from "/src/assets/images/star.png";
import { trackEvent } from "../../utils/analytics.js";
import { prefersReducedMotion } from "../../utils/motion.js";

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

export default function Hero() {
  // Refs for the elements we animate with GSAP on mount
  const nameRef = useRef(null);
  const introRef = useRef(null);
  const artRef = useRef(null);
  const scrollRef = useRef(null);
  const starRef = useRef(null);
  const isStarSpinningRef = useRef(false);
  const [particlesConfig, setParticlesConfig] = useState(null);

  const handleResumeClick = (label = "Hero Resume") => {
    trackEvent({
      category: "Resume",
      action: "download_click",
      label,
    });
  };

  // Titles that cycle through the typing animation in the terminal
  const roles = [
    "Data Scientist & Engineer.",
    "Full-Stack Software Engineer.",
    "Machine Learning Developer.",
    "Builder of Intelligent Applications.",
    "Developer who turns data into insight.",
  ];

  // Terminal window colors
  const terminalBackground = "#1a1a1a";
  const terminalText = "#00ff00";
  const windowControlColor = "#bbbbbb";

  const handleTerminalMouseEnter = () => {
    if (isStarSpinningRef.current || !starRef.current) return;

    isStarSpinningRef.current = true;
    gsap.fromTo(
      starRef.current,
      { rotation: 0 },
      {
        rotation: 360,
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(starRef.current, { rotation: 0 });
          isStarSpinningRef.current = false;
        },
      },
    );
  };

  //Create the particles effect
  useLayoutEffect(() => {
    let cancelled = false;

    const enableParticles = (lowPower) => {
      if (cancelled || prefersReducedMotion()) return;
      setParticlesConfig({
        quantity: lowPower ? 80 : 170,
        size: lowPower ? 0.65 : 0.85,
      });
    };

    const killHeroTweens = () => {
      if (nameRef.current) {
        gsap.killTweensOf(nameRef.current);
        gsap.killTweensOf(nameRef.current.querySelectorAll(".hero-char"));
      }
      if (introRef.current) gsap.killTweensOf(introRef.current);
      if (artRef.current) gsap.killTweensOf(artRef.current);
      if (scrollRef.current) gsap.killTweensOf(scrollRef.current);
    };

    const chars = nameRef.current
      ? nameRef.current.querySelectorAll(".hero-char")
      : [];
    const reducedMotion = prefersReducedMotion();

    if (reducedMotion) {
      if (chars.length)
        gsap.set(chars, { opacity: 1, yPercent: 0, clearProps: "transform" });
      if (introRef.current) gsap.set(introRef.current, { x: 0, opacity: 1 });
      if (artRef.current) gsap.set(artRef.current, { scale: 1, opacity: 1 });
      if (scrollRef.current) gsap.set(scrollRef.current, { opacity: 1, y: 0 });
      return;
    }

    if (chars.length) {
      gsap.set(chars, {
        opacity: 0,
        yPercent: window.innerHeight < 750 ? 12 : -80,
        force3D: true,
      });
    }
    if (introRef.current) {
      gsap.set(introRef.current, { opacity: 0, x: -24, force3D: true });
    }
    if (artRef.current) {
      gsap.set(artRef.current, { opacity: 0, scale: 0.97, force3D: true });
    }
    if (scrollRef.current) {
      gsap.set(scrollRef.current, { opacity: 0, y: 16, force3D: true });
    }

    //Run the intro animation
    const runIntro = async () => {
      if (document.fonts?.ready) {
        try {
          await document.fonts.ready;
        } catch {}
      }
      if (cancelled) return;

      const avgFrameMs = await measureFrameBudget();
      if (cancelled) return;

      const lowPower = avgFrameMs > 24;
      const fewerParticles =
        lowPower ||
        (typeof navigator.hardwareConcurrency === "number" &&
          navigator.hardwareConcurrency <= 4);

      if (chars.length) {
        gsap.set(chars, { willChange: "transform, opacity" });

        if (lowPower) {
          gsap.set(chars, { opacity: 1, yPercent: 0, clearProps: "transform" });
          gsap.fromTo(
            nameRef.current,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power2.out",
              force3D: true,
              onComplete: () => {
                gsap.set(chars, { clearProps: "willChange" });
                enableParticles(true);
              },
            },
          );
        } else {
          gsap.to(chars, {
            opacity: 1,
            yPercent: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.05,
            force3D: true,
            onComplete: () => {
              gsap.set(chars, { clearProps: "willChange" });
              enableParticles(fewerParticles);
            },
          });
        }
      } else {
        enableParticles(fewerParticles);
      }

      if (introRef.current) {
        gsap.to(introRef.current, {
          x: 0,
          opacity: 1,
          duration: lowPower ? 0.7 : 1.1,
          ease: "power3.out",
          delay: lowPower ? 0.15 : 0.45,
          force3D: true,
        });
      }
      if (artRef.current) {
        gsap.to(artRef.current, {
          scale: 1,
          opacity: 1,
          duration: lowPower ? 0.8 : 1.3,
          ease: "power3.out",
          delay: lowPower ? 0.2 : 0.7,
          force3D: true,
        });
      }
      if (scrollRef.current) {
        gsap.to(scrollRef.current, {
          opacity: 1,
          y: 0,
          duration: lowPower ? 0.6 : 0.9,
          ease: "power3.out",
          delay: lowPower ? 0.3 : 1,
          force3D: true,
        });
      }
    };

    runIntro();

    return () => {
      cancelled = true;
      killHeroTweens();
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full select-none items-start justify-center overflow-visible md:items-center"
      style={{ scrollMarginTop: 96 }}
    >
      {/* Particles effect */}
      {particlesConfig && (
        <Particles
          className="absolute inset-0 z-0"
          quantity={particlesConfig.quantity}
          ease={80}
          color="#8C8C73"
          size={particlesConfig.size}
        />
      )}
      <div
        className="z-10 flex w-full max-w-[1200px] flex-col items-center justify-start px-6 pb-8 pt-36 md:min-h-[80vh] md:justify-center md:pb-0 md:pt-24"
        style={{ scrollMarginTop: 96 }}
      >
        {/* Name headline, split into spans so each letter can animate on its own */}
        <div className="mb-3 w-full md:mb-6">
          <h1
            ref={nameRef}
            aria-label="Daniel Osawaru"
            className="w-full whitespace-nowrap text-center font-extrabold uppercase leading-tight tracking-tight"
            style={{
              color: "#000",
              zIndex: 100,
              fontSize: "clamp(26px, 6.5vw, 88px)",
            }}
          >
            {"DANIEL OSAWARU".split("").map((char, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="hero-char inline-block opacity-0"
                style={{
                  transformOrigin: "50% 100%",
                  backfaceVisibility: "hidden",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>
        </div>

        {/* Quote + terminal + quote: three columns on desktop, stacked on mobile */}
        <div className="flex w-full flex-col items-center justify-start gap-4 md:flex-row md:items-start md:justify-center md:gap-8">
          {/* Left column (desktop only): quote and resume button */}
          <div className="w-full md:w-1/3 md:pl-4">
            <div className="hidden md:block">
              <blockquote className="mt-4 max-w-xs italic text-secondary-700">
                “Life is too short to get bogged down and be discouraged. You
                have to keep moving. You have to keep going. Put one foot in
                front of the other, smile and just keep on rolling.” <br />-
                Kobe Bryant
              </blockquote>
              <a
                href="/Daniel_Osawaru_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="button hover-grow mb-6 mt-8 inline-block"
                onClick={() => handleResumeClick("Hero Desktop Resume")}
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Center column: fake terminal window */}
          <div className="z-30 flex w-full items-center justify-center md:w-1/3">
            <div
              className="mt-2 h-[280px] w-[clamp(200px,42vw,300px)] rounded-xl p-5 md:h-[250px] md:w-[350px]"
              onMouseEnter={handleTerminalMouseEnter}
              style={{
                backgroundColor: terminalBackground,
                boxShadow: "0 15px 50px rgba(0,0,0,0.6)",
                zIndex: 20,
                fontFamily: "'Courier New', Courier, monospace",
                color: terminalText,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
              }}
            >
              {/* Title bar with the red/yellow/green traffic-light dots */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "1.5rem",
                  paddingBottom: "0.5rem",
                  borderBottom: `1px solid ${terminalText}33`,
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#ff5f56",
                    marginRight: "5px",
                  }}
                ></div>
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#ffbd2e",
                    marginRight: "5px",
                  }}
                ></div>
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "#27c93f",
                    marginRight: "15px",
                  }}
                ></div>
                <span
                  style={{
                    color: windowControlColor,
                    fontSize: "1.2rem",
                    marginLeft: "auto",
                  }}
                >
                  <img
                    ref={starRef}
                    src={star}
                    alt="star icon"
                    className="h-6 w-6"
                    style={{ transformOrigin: "center center" }}
                  />
                </span>
              </div>

              {/* Fake command history*/}
              <span style={{ fontSize: "1rem", lineHeight: "1.5" }}>
                <span style={{ color: "#ffffff" }}>user:~$</span>{" "}
                <span style={{ color: terminalText }}>
                  cd projects/data-analytics
                </span>
                <br />
                <span style={{ color: "#ffffff" }}>user:~$</span>{" "}
                <span style={{ color: terminalText }}>git status</span>
                <br />
                <span style={{ color: "lightblue" }}>On branch main</span>
              </span>

              <br />

              {/* Last line types out the rotating role titles */}
              <span style={{ fontSize: "1rem", lineHeight: "1.5" }}>
                <span style={{ color: "#ffffff" }}>user:~$</span>{" "}
                <span style={{ color: terminalText }}>echo "I am a </span>
                <span style={{ color: terminalText }}>
                  <ReactTyped
                    strings={roles}
                    typeSpeed={60}
                    backSpeed={30}
                    backDelay={1500}
                    loop
                    cursorChar="_"
                  />
                </span>
                <span style={{ color: terminalText }}>"</span>
              </span>
            </div>
          </div>

          {/* Right column: shows the quote + resume button on mobile only */}
          <div className="w-full md:flex md:w-1/3 md:flex-col md:items-start md:pl-2 ">
            <div className="p-bottom-1 mt-4 w-full px-6 pb-6 text-center md:hidden">
              <blockquote className="mx-auto max-w-md italic text-secondary-700">
                “Life is too short to get bogged down and be discouraged. You
                have to keep moving. You have to keep going. Put one foot in
                front of the other, smile and just keep on rolling.” <br />-
                Kobe Bryant
              </blockquote>
              <a
                href="/Daniel_Osawaru_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="button hover-grow mb-6 mt-8 inline-block"
                onClick={() => handleResumeClick("Hero Mobile Resume")}
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Social links: a row at the bottom on mobile, a side column on desktop */}
      <div
        className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 translate-y-2/3 flex-row items-center space-x-4 
       md:bottom-auto md:left-auto md:right-8 md:top-1/2 
       md:-translate-y-1/2 md:translate-x-0 md:flex-col md:space-x-0 md:space-y-4"
      >
        <a
          href="https://github.com/dosawaru"
          target="_blank"
          rel="noreferrer"
          className="hover-grow flex h-11 w-11 items-center justify-center rounded bg-transparent text-secondary-600"
          aria-label="GitHub"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.17-1.11-1.48-1.11-1.48-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.54 2.36 1.1 2.93.84.09-.66.35-1.1.64-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0112 6.8c.85.004 1.71.12 2.51.35 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .26.18.58.69.48A10 10 0 0022 12c0-5.52-4.48-10-10-10z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/daniel-osawaru/"
          target="_blank"
          rel="noreferrer"
          className="hover-grow flex h-10 w-10 items-center justify-center rounded bg-transparent text-secondary-600"
          aria-label="LinkedIn"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 448 512"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z" />
          </svg>
        </a>
        <EmailButton />
      </div>

      {/* Availability note tucked in the bottom-right corner (desktop only) */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 z-40 hidden text-right md:block"
      >
        <p className="text-sm font-light text-gray-500">
          Looking for Full-Time Opportunities
        </p>
        <p className="text-4xl font-extrabold md:text-5xl lg:text-6xl">
          Dec 2026
        </p>
      </div>
    </section>
  );
}
