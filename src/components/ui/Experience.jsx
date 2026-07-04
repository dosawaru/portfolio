import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useEffect } from "react";

export default function Experience({ description, items }) {
  const experiences = useRef(null);
  const body = useRef(null);
  const job = useRef(null);
  const line = useRef(null);

  // Reveal the text and draw the divider line when scrolled into view
  useEffect(() => {
    ScrollTrigger.create({
      trigger: experiences.current,
      start: "150px bottom",
      animation: gsap
        .timeline()
        .to(
          body.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.2
        )
        .to(
          line.current,
          { width: "100%", ease: "power4.inOut", duration: 1.5 },
          0.2
        )
        .to(
          job.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.5
        ),

      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [experiences]);

  return (
    <div
      ref={experiences}
      className=" mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-24"
    >
      <div
        ref={job}
        className=" translate-y-10 select-none leading-tight text-secondary-600 opacity-0"
      >
        {items.map((item, index) => {
          return (
            <p
              key={index}
              className={`font-general text-special font-bold transition-colors duration-300 ${
                index === items.length - 1
                  ? "mt-3 text-lg text-accent-300 sm:text-base [.theme-dark_&]:text-secondary-100"
                  : ""
              }`}
            >
              {item}
            </p>
          );
        })}
      </div>
      <div className="space-y-6">
        <div className="space-y-3 2xl:space-y-10">
          <div
            ref={body}
            className="max-w-md translate-y-10 text-body-1 opacity-0 transition-colors duration-300 xl:max-w-2xl [.theme-dark_&]:text-secondary-200"
          >
            {Array.isArray(description) ? (
              description.map((line, i) => {
                // Pull out numbers like 30%, 2,000+ or 95% so we can bold them
                const numberTokenRegex = /^\d{1,3}(?:[,\d]*)(?:\+|%)?$/;
                const splitRegex = /(\b\d{1,3}(?:[,\d]*)(?:\+|%)?)/g;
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
                      )
                    )}
                  </p>
                );
              })
            ) : (
              <p>{description}</p>
            )}
          </div>
        </div>
        <div
          ref={line}
          className="h-1 w-0 bg-accent-100 opacity-50 md:hidden"
        ></div>
      </div>
    </div>
  );
}
