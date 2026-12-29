import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useEffect } from "react";
import { prefersReducedMotion } from "../../utils/motion.js";

export default function Experience({
  title,
  description,
  items,
  index,
  skills = false,
}) {
  const experiences = useRef(null);
  const body = useRef(null);
  const job = useRef(null);
  const line = useRef(null);
  const number = useRef(null);

  // Reveal the text and draw the divider line when scrolled into view
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([body.current, job.current], { opacity: 1, y: 0 });
      if (skills && number.current) {
        gsap.set(number.current, { autoAlpha: 1, right: 0 });
      } else if (line.current) {
        gsap.set(line.current, { width: "100%" });
      }
      return;
    }

    const tl = gsap.timeline();

    tl.to(
      body.current,
      { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
      0.2,
    );

    if (skills && number.current) {
      // Skills: fly the big index number in from the right
      gsap.set(number.current, { autoAlpha: 0, right: -120 });
      tl.to(
        number.current,
        { autoAlpha: 1, right: 0, ease: "power4.out", duration: 1.25 },
        0.2,
      );
    } else if (line.current) {
      tl.to(
        line.current,
        { width: "100%", ease: "power4.inOut", duration: 1.5 },
        0.2,
      );
    }

    tl.to(
      job.current,
      { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
      0.5,
    );

    ScrollTrigger.create({
      trigger: experiences.current,
      start: "150px bottom",
      animation: tl,
      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [experiences, skills]);

  return (
    <div
      ref={experiences}
      className={`mt-10 grid grid-cols-1 gap-5 ${
        skills
          ? "md:grid-cols-[auto_1fr] md:gap-12 lg:gap-16"
          : "md:grid-cols-2 md:gap-24"
      }`}
    >
      <div
        ref={job}
        className="reveal-hidden translate-y-10 select-none leading-tight text-secondary-600 opacity-0"
      >
        {items.map((item, index) => {
          const isDate = index === items.length - 1;
          const isLocation = !skills && index > 1 && !isDate;
          const dateSpacing = !skills && index > 2 ? "mt-1" : "mt-3";
          return (
            <p
              key={index}
              className={`font-general font-bold transition-colors duration-300 ${
                isLocation ? "" : "text-special"
              } ${
                isDate || isLocation
                  ? `${dateSpacing} text-lg text-accent-200 sm:text-base [.theme-dark_&]:text-secondary-100`
                  : ""
              }`}
            >
              {item}
            </p>
          );
        })}
      </div>
      <div
        className={
          skills
            ? "relative flex flex-col justify-center space-y-5 md:border-l md:border-accent-100/40 md:pl-10 lg:pl-16"
            : "space-y-6"
        }
      >
        {skills && index != null && (
          <span
            ref={number}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 select-none font-general text-[8rem] font-extrabold leading-[0.8] text-accent-100/20 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:text-[9rem] lg:text-[12rem]"
          >
            {String(index).padStart(2, "0")}
          </span>
        )}
        {skills && title && (
          <h3 className="relative z-10 font-general text-2xl font-bold capitalize leading-tight text-accent-300 sm:text-3xl [.theme-dark_&]:text-secondary-100">
            {title}
          </h3>
        )}
        <div
          className={
            skills
              ? "relative z-10 space-y-3 2xl:space-y-10"
              : "space-y-3 2xl:space-y-10"
          }
        >
          <div
            ref={body}
            className="reveal-hidden max-w-md translate-y-10 text-body-1 opacity-0 transition-colors duration-300 xl:max-w-2xl [.theme-dark_&]:text-secondary-200"
          >
            {Array.isArray(description) ? (
              description.map((line, i) => {
                // Pull out numbers like 30%, 2,000+ or 95% so we can bold them
                const numberTokenRegex = /^\d{1,3}(?:[,\d]*)(?:\+|%)?$/;
                const splitRegex =
                  /(\b\d{1,3}(?:,?\d)*(?:\+|%|(?![A-Za-z\d])))/g;
                const parts = line.split(splitRegex).filter(Boolean);

                return (
                  <p key={i} className="mb-3 space-y-3 leading-tight">
                    {parts.map((part, idx) =>
                      numberTokenRegex.test(part) ? (
                        <span key={idx} className="font-extrabold">
                          {part}
                        </span>
                      ) : (
                        <span key={idx}>{part}</span>
                      ),
                    )}
                  </p>
                );
              })
            ) : (
              <p>{description}</p>
            )}
          </div>
        </div>
        {!skills && (
          <div
            ref={line}
            className="h-1 w-0 bg-accent-100 opacity-50 md:hidden"
          ></div>
        )}
      </div>
    </div>
  );
}
