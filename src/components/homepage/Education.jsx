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
    dates: "Jan 2025 — Present",
    courses: [
      "Data Processing at Scale",
      "Statistical Machine Learning",
      "Probability & Random Processes",
      "Data Visualization",
      "Data Mining",
      "Computing Data-Driven Optimization",
      "Analyzing Big Data",
      "Software Security",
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

  // Reveal the section heading, then stagger the cards in as the user scrolls
  useEffect(() => {
    const heading = section.current?.querySelector(".heading");

    if (prefersReducedMotion()) {
      if (heading) gsap.set(heading, { opacity: 1, y: 0 });
      gsap.set(cards.current, { opacity: 1, y: 0 });
      return;
    }

    ScrollTrigger.create({
      trigger:
        section.current?.querySelector(".section-heading") ?? section.current,
      start: "top 550px",
      animation: gsap.to(heading, {
        opacity: 1,
        y: 0,
        ease: "power4.out",
        duration: 1,
      }),
      toggleActions: "play none none none",
    });

    ScrollTrigger.create({
      trigger: section.current,
      start: "150px bottom",
      animation: gsap.to(cards.current, {
        opacity: 1,
        y: 0,
        ease: "power4.out",
        duration: 1.1,
        stagger: 0.15,
      }),
      toggleActions: "play none none none",
    });

    ScrollTrigger.refresh();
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
          <div
            key={item.school}
            ref={(el) => (cards.current[index] = el)}
            className="reveal-hidden relative translate-y-12 pl-6 opacity-0 md:pl-12"
          >
            {/* Timeline rail: dot + connecting line */}
            <span className="absolute left-0 top-3 z-10 h-3.5 w-3.5 rounded-full bg-accent-300 ring-4 ring-secondary-200 [.theme-dark_&]:bg-secondary-100" />
            {index !== schools.length - 1 && (
              <span className="absolute bottom-[-2rem] left-[6px] top-6 w-px bg-secondary-400" />
            )}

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
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-secondary-400 px-3 py-1 text-body-4 font-medium text-accent-300 [.theme-dark_&]:border-accent-100 [.theme-dark_&]:text-secondary-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-300 [.theme-dark_&]:bg-secondary-100" />
                    GPA {item.gpa}
                  </span>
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
        ))}
      </div>
    </section>
  );
}
