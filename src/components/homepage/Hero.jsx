import { gsap } from "gsap";
import { useRef, useEffect } from "react";
import EmailButton from "../ui/EmailButton";

export default function Hero() {
  const nameRef = useRef(null);
  const introRef = useRef(null);
  const artRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    // Use explicit fromTo animations with small delays so final opacity is guaranteed to 1
    if (nameRef.current) {
      gsap.fromTo(
        nameRef.current,
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0 }
      );
    }
    if (introRef.current) {
      gsap.fromTo(
        introRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.6 }
      );
    }
    if (artRef.current) {
      gsap.fromTo(
        artRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power4.out", delay: 0.9 }
      );
    }
    if (scrollRef.current) {
      gsap.fromTo(
        scrollRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: "power4.out", delay: 1.2 }
      );
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full select-none items-center justify-center"
      style={{ scrollMarginTop: 96 }}
    >
      {/* Top-left status removed (moved to NavBar) and top-center placeholder removed */}

      {/* Top-right nav kept in NavBar component — do not change here */}

      {/* Main content area */}
      <div
        className="z-10 flex min-h-[80vh] w-full max-w-[1200px] flex-col items-center justify-center px-6 pt-20 md:pt-24"
        style={{ scrollMarginTop: 96 }}
      >
        {/* Headline: full-width row on top */}
        <div className="mb-6 w-full">
          <h1
            ref={nameRef}
            className="w-full whitespace-normal text-center font-extrabold uppercase leading-tight tracking-tight"
            style={{
              color: "#000",
              zIndex: 100,
              fontSize: "clamp(48px,8vw,120px)",
            }}
          >
            DANIEL OSAWARU
          </h1>
        </div>

        {/* Three-column area centered under the name (stacks on small screens) */}
        <div className="flex w-full flex-col items-center justify-center gap-6 md:flex-row md:items-start md:justify-center md:gap-8">
          {/* Left column: intro + resume button (shows first on md left) */}
          <div className="w-full md:w-1/3 md:pl-4">
            <div className="hidden md:block">
              <blockquote
                ref={introRef}
                className="mt-4 max-w-xs italic text-secondary-500"
              >
                “Design is the bridge between ideas and reality — I craft
                interfaces that people love to use.”
              </blockquote>
              <a
                href="/Daniel_Osawaru_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="button hover-grow mb-6 mt-8 inline-block"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Center column: art block */}
          <div className="z-30 flex w-full items-center justify-center md:w-1/3">
            <div
              ref={artRef}
              className="mt-2 rounded-xl"
              style={{
                height: "min(40vh,420px)",
                width: "clamp(180px,38vw,320px)",
                backgroundColor: "#000",
                boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
                zIndex: 20,
              }}
            ></div>
          </div>

          {/* Right column: spacer / future links */}
          <div className="w-full md:flex md:w-1/3 md:flex-col md:items-start md:pl-2 ">
            {/* On small screens show intro under art (kept below via ordering) */}
            <div className="p-bottom-1 mt-6 w-full px-6 pb-8 text-center md:hidden">
              <blockquote className="mx-auto max-w-md italic text-secondary-500">
                “Design is the bridge between ideas and reality — I craft
                interfaces that people love to use.”
              </blockquote>
              <a
                href="/resume.pdf"
                download="Daniel-Osawaru-Resume.pdf"
                className="button hover-grow mt-6 inline-block"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left social icons + opportunities */}
      <div
        className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2 translate-y-2/3 flex-row items-center space-x-4 
       md:bottom-8 md:bottom-auto md:left-8 md:left-auto md:right-8 md:top-1/2 
       md:-translate-y-1/2 md:translate-x-0 md:flex-col md:space-x-0 md:space-y-4"
      >
        <a
          href="https://github.com/dosawaru"
          target="_blank"
          className="hover-grow flex h-11 w-11 items-center justify-center rounded bg-transparent text-secondary-600"
          aria-label="Github"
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

      {/* Bottom-right scroll hint kept subtle */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 hidden text-right md:block "
      >
        <p className="text-sm font-light text-gray-500">
          Looking for Full-Time Opportunities
        </p>
        <p className="text-6xl font-extrabold">JAN 2026</p>
      </div>
    </section>
  );
}
