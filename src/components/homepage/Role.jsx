import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GOAL_TEXT =
  "My goal is to become a data-driven engineer who creates scalable and reliable digital solutions that address real challenges and drive meaningful impact for businesses and users.";

export default function Role({ forwardedRef }) {
  const headingRef = useRef(null);

  useEffect(() => {
    const words = headingRef.current?.querySelectorAll(".role-word");
    if (!words || !words.length) return;

    const anim = gsap.fromTo(
      words,
      { color: "#D1D1C7" },
      {
        color: "#0E0E0C",
        ease: "none",
        stagger: 0.4,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          end: "top 25%",
          scrub: true,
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
      ref={forwardedRef}
      id="goal"
      className="nav-change my-20 flex select-none flex-col items-center justify-center overflow-hidden py-10 md:my-32"
      aria-label="my goal"
    >
      <div className="flex w-full items-center space-x-20">
        <h1
          ref={headingRef}
          aria-label={GOAL_TEXT}
          className="text-[clamp(2rem,5vw,6rem)] font-medium leading-[1.20em] text-secondary-400 md:leading-[1.08em]"
        >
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
