import { useEffect, useRef } from "react";
import profileImg from "/src/assets/images/profile.jpg";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { prefersReducedMotion } from "../../utils/motion.js";

export default function About() {
  const profile = useRef(null);
  const aboutSection = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);

  // Fade the heading then the body text in as the section enters the viewport
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([heading.current, body.current], { opacity: 1, y: 0 });
      return;
    }

    ScrollTrigger.create({
      trigger: aboutSection.current,
      start: "top 400px",
      animation: gsap
        .timeline()
        .to(
          heading.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0,
        )
        .to(
          body.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.2,
        ),

      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [aboutSection]);

  return (
    <section
      ref={aboutSection}
      aria-label="about me"
      id="about"
      className="my-24 overflow-hidden md:my-32"
    >
      <Heading title="about me" />
      <div className="mt-10 flex flex-col items-start gap-8 md:flex-row lg:gap-10 ">
        <div className="top-28 overflow-hidden rounded-md md:sticky md:w-1/2">
          <img
            ref={profile}
            loading="lazy"
            className="aspect-square h-auto w-full rounded-md object-cover object-center md:aspect-auto"
            src={profileImg}
            width="600"
            height="800"
            alt="portrait image of daniel"
          />
        </div>
        <div className="top-20 sm:sticky md:top-28 md:w-1/2 lg:top-32">
          <div className="w-full space-y-4 2xl:space-y-10">
            <h3
              ref={heading}
              className="reveal-hidden translate-y-10 text-heading-3 font-semibold leading-tight text-secondary-700 opacity-0"
            >
              A brief intro, who am I?
            </h3>
            <p
              ref={body}
              className="reveal-hidden translate-y-10 text-body-2 opacity-0"
            >
              I am a software developer and data science master’s student based
              in Tempe, Arizona, born and raised in Toronto, Canada.
              <br></br>
              <br></br> I am passionate about building applications, exploring
              cloud systems, and creating web experiences that are both
              functional and user-friendly. I am currently exploring how to
              leverage AI and deepen my understanding of how it works,
              continuously learning and experimenting with new technologies. I
              look to help create solutions that not only solve problems for
              everyday people but also enhance user experiences and drive
              innovation (e.g. the governance tool I built at CIBC as a software
              developer intern).
              <br></br>
              <br></br>
              Beyond technology and coding, I love following sports, continually
              working on personal growth, and experimenting with new recipes in
              the kitchen.
              <br></br>
              <br></br>I am currently seeking full-time opportunities starting
              Dec 2026. If you have a role that aligns with my skills and
              aspirations, please feel free to reach out!
              <br></br>
              <br></br>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
