import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useEffect } from "react";
import Heading from "../ui/Heading";
import { prefersReducedMotion } from "../../utils/motion.js";

const schools = [
  {
    school: "Arizona State University",
    location: "Tempe, AZ",
    degree: "M.S. in Data Science, Analytics, and Engineering",
    gpa: "3.6",
    dates: "Jan 2025 — Dec 2026",
    courses: [
      "Data Processing at Scale",
      "Statistical Machine Learning",
      "Probability & Random Processes",
      "Data Visualization",
      "Data Mining",
      "Computing Data-Driven Optimization",
      "Analyzing Big Data",
      "Software Security",
      "Applied Machine Learning",
    ],
  },
  {
    school: "Toronto Metropolitan University",
    location: "Toronto, ON",
    degree: "B.Eng. in Computer Engineering",
    gpa: "3.6",
    dates: "Sep 2018 — Jun 2023",
    courses: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Object-Oriented Analysis and Design",
      "Intro to Computer Vision",
      "Fundamentals of Data Engineering",
      "Network Security",
      "Computer Networks",
      "Software Systems",
    ],
  },
];

export default function Education() {
  const section = useRef(null);
  const cards = useRef([]);
  const dots = useRef([]);
  const lines = useRef([]);

  // Animate the timeline rail when the education section scrolls into view
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(cards.current, { opacity: 1, y: 0 });
      gsap.set(dots.current, { autoAlpha: 1 });
      gsap.set(lines.current, { scaleY: 1 });
      return;
    }

    gsap.set(dots.current, { autoAlpha: 0 });
    gsap.set(lines.current, { scaleY: 0, transformOrigin: "top center" });

    const timelineTl = gsap.timeline({
      scrollTrigger: {
        trigger: section.current,
        start: "150px bottom",
        toggleActions: "play none none none",
      },
    });

    const firstDot = dots.current[0];
    const connectorLine = lines.current[0];
    const secondDot = dots.current[1];

    if (firstDot) {
      timelineTl.to(firstDot, {
        autoAlpha: 1,
        duration: 0.45,
        ease: "power2.out",
      });
    }

    if (connectorLine) {
      timelineTl.to(connectorLine, {
        scaleY: 1,
        duration: 0.9,
        ease: "power2.inOut",
      });
    }

    if (secondDot) {
      timelineTl.to(
        secondDot,
        { autoAlpha: 1, duration: 0.45, ease: "power2.out" },
        "-=0.15",
      );
    }

    timelineTl.to(
      cards.current,
      {
        opacity: 1,
        y: 0,
        ease: "power4.out",
        duration: 1.1,
        stagger: 0.15,
      },
      "-=0.3",
    );

    ScrollTrigger.refresh();

    return () => {
      timelineTl.scrollTrigger?.kill();
      timelineTl.kill();
    };
  }, []);

  return (
    <section
      ref={section}
      id="education"
      className="my-24 overflow-hidden md:my-32"
      aria-label="education"
    >
      <Heading title="education" />

      <div className="mt-10 space-y-6 md:space-y-8">
        {schools.map((item, index) => (
          <div key={item.school} className="relative pl-8 md:pl-14">
            {/* Timeline rail sits outside the fading card so dots stay visible */}
            <div
              className="pointer-events-none absolute bottom-0 left-0 top-0 w-6 md:w-7"
              aria-hidden="true"
            >
              <span
                ref={(el) => (dots.current[index] = el)}
                className="absolute left-1/2 top-3 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-accent-300 opacity-0 ring-4 ring-secondary-200 [.theme-dark_&]:bg-secondary-100"
              />
              {index !== schools.length - 1 && (
                <span
                  ref={(el) => (lines.current[index] = el)}
                  className="absolute bottom-[-2rem] left-1/2 top-6 w-px -translate-x-1/2 bg-secondary-400"
                />
              )}
            </div>

            <div
              ref={(el) => (cards.current[index] = el)}
              className="reveal-hidden translate-y-12 opacity-0"
            >
              <article className="rounded-2xl border border-secondary-300 bg-secondary-200/40 p-6 transition-colors duration-300 hover:border-secondary-500 md:p-8 [.theme-dark_&]:border-accent-200 [.theme-dark_&]:bg-accent-400/40">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <h3 className="text-special font-semibold leading-tight text-accent-300 [.theme-dark_&]:text-secondary-100">
                      {item.school}
                    </h3>
                    <p className="mt-1 text-body-1 text-secondary-700 [.theme-dark_&]:text-secondary-300">
                      {item.degree}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col md:items-end">
                    {/* <span className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary-400 px-3 py-1 text-body-4 font-medium text-accent-300 [.theme-dark_&]:border-accent-100 [.theme-dark_&]:text-secondary-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-300 [.theme-dark_&]:bg-secondary-100" />
                    GPA {item.gpa}
                  </span> */}
                    <span className="mt-2 text-body-4 text-secondary-600 md:text-right">
                      {item.location} • {item.dates}
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-secondary-300 pt-5 [.theme-dark_&]:border-accent-200">
                  <p className="mb-3 text-body-4 font-medium uppercase tracking-wider text-secondary-600">
                    Relevant Courses
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {item.courses.map((course) => (
                      <li
                        key={course}
                        className="rounded-full border border-secondary-300 bg-secondary-100 px-3 py-1.5 text-body-4 text-secondary-700 transition-colors duration-200 hover:border-accent-100 hover:text-accent-300 [.theme-dark_&]:border-accent-200 [.theme-dark_&]:bg-accent-400/60 [.theme-dark_&]:text-secondary-200"
                      >
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
