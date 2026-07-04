import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GOAL_TEXT =
  "My goal is to become a data-driven engineer who creates scalable and reliable digital solutions that address real challenges and drive meaningful impact for businesses and users.";

export default function Role({ forwardedRef }) {
  const headingRef = useRef(null);
  const sectionRef = useRef(null);

  // Keep our own ref while also passing the node up to the parent's forwardedRef
  const setSectionRef = (el) => {
    sectionRef.current = el;
    if (typeof forwardedRef === "function") forwardedRef(el);
    else if (forwardedRef) forwardedRef.current = el;
  };

  // Pin the section and darken each word one by one as the user scrolls through
  useEffect(() => {
    const words = headingRef.current?.querySelectorAll(".role-word");
    if (!words || !words.length || !sectionRef.current) return;

    const anim = gsap.fromTo(
      words,
      { color: "#D1D1C7" },
      {
        color: "#0E0E0C",
        ease: "none",
        stagger: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center center",
          end: "+=100%",
          pin: true,
          pinSpacing: true,
          scrub: true,
          refreshPriority: 1,
        },
      },
    );

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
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
          className="text-[clamp(2rem,5vw,6rem)] font-medium leading-[1.20em] text-secondary-400 md:leading-[1.08em]"
        >
          {/* Split into words so each can be colored individually during scroll */}
          {GOAL_TEXT.split(" ").map((word, i) => (
            <span key={i} aria-hidden="true" className="role-word">
              {word}{" "}
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
