import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/motion.js";

gsap.registerPlugin(ScrollTrigger);

const GOAL_TEXT =
  "My goal is to create practical, everyday applications that make life a little easier. I hope to build software that doesn't just function as intended, but has a meaningful, positive impact on the people using it.";

const INACTIVE = "#D1D1C7";
const ACTIVE = "#0E0E0C";

export default function Role({ forwardedRef }) {
  const headingRef = useRef(null);
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);

  const setSectionRef = (el) => {
    sectionRef.current = el;
    if (typeof forwardedRef === "function") forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  useEffect(() => {
    const heading = headingRef.current;
    const letters = heading?.querySelectorAll(".role-letter");
    const cursor = cursorRef.current;
    if (!letters?.length || !sectionRef.current || !heading) return;

    if (prefersReducedMotion()) {
      gsap.set(letters, { color: ACTIVE });
      if (cursor) gsap.set(cursor, { opacity: 0 });
      return;
    }

    gsap.set(letters, { color: INACTIVE });
    if (cursor) {
      gsap.set(cursor, {
        opacity: 0,
        backgroundColor: ACTIVE,
        transformOrigin: "top left",
      });
    }

    let blink = null;

    const placeCursor = (letterEl) => {
      if (!cursor || !letterEl) return;
      const hRect = heading.getBoundingClientRect();
      const lRect = letterEl.getBoundingClientRect();
      gsap.set(cursor, {
        x: lRect.right - hRect.left + 1,
        y: lRect.top - hRect.top + lRect.height * 0.08,
        height: lRect.height * 0.8,
      });
    };

    const showCursor = () => {
      if (!cursor) return;
      gsap.set(cursor, { opacity: 1 });
      blink?.restart(true);
    };

    const hideCursor = (duration = 0.2) => {
      blink?.pause(0);
      if (cursor) gsap.to(cursor, { opacity: 0, duration });
    };

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "center center",
      end: "+=100%",
      pin: true,
      pinSpacing: true,
      scrub: true,
      refreshPriority: 1,
      onUpdate: (self) => {
        const p = self.progress;
        const n = letters.length;
        let activeLetter = letters[0];

        letters.forEach((letter, i) => {
          const start = i / n;
          const end = (i + 1) / n;

          if (p >= end) {
            gsap.set(letter, { color: ACTIVE });
            activeLetter = letter;
          } else if (p > start) {
            const local = (p - start) / (end - start);
            gsap.set(letter, {
              color: gsap.utils.interpolate(INACTIVE, ACTIVE, local),
            });
            activeLetter = letter;
          } else {
            gsap.set(letter, { color: INACTIVE });
          }
        });

        if (p >= 1) activeLetter = letters[n - 1];
        placeCursor(activeLetter);
      },
      onEnter: showCursor,
      onEnterBack: showCursor,
      onLeave: () => hideCursor(0.25),
      onLeaveBack: () => hideCursor(0.2),
    });

    placeCursor(letters[0]);

    if (cursor) {
      blink = gsap.to(cursor, {
        opacity: 0.2,
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        paused: true,
      });
    }

    ScrollTrigger.refresh();

    return () => {
      st.kill();
      blink?.kill();
      if (cursor) gsap.killTweensOf(cursor);
    };
  }, []);

  return (
    <section
      ref={setSectionRef}
      id="goal"
      className="nav-change flex select-none flex-col items-center justify-center py-32 md:py-44"
      aria-label="my goal"
    >
      <div className="flex w-full items-center space-x-20">
        <h1
          ref={headingRef}
          aria-label={GOAL_TEXT}
          className="relative text-[clamp(2rem,5vw,6rem)] font-medium leading-[1.20em] text-secondary-400 md:leading-[1.08em]"
        >
          {GOAL_TEXT.split("").map((char, i) => (
            <span key={i} aria-hidden="true" className="role-letter">
              {char}
            </span>
          ))}
          <span
            ref={cursorRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 w-[3px] rounded-sm md:w-[4px]"
            style={{ willChange: "transform, opacity" }}
          />
        </h1>
      </div>
    </section>
  );
}
