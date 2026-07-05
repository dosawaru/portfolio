import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import Lenis from "lenis";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/motion.js";
import { scrollToElement, setLenis, getScrollTarget } from "../../utils/scroll.js";

// Anchor links shown in the nav; each points to a section id on the page
const navLinks = [
  { href: "#about", label: "about" },
  { href: "#education", label: "education" },
  { href: "#experience", label: "experiences" },
  { href: "#works", label: "projects" },
  { href: "#skills", label: "skills" },
];

export default function NavBar({ sectionRefs }) {
  const navBar = useRef(null);
  const logo = useRef(null);
  const cta = useRef(null);
  const menu = useRef(null);
  const lenisRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  gsap.registerPlugin(ScrollTrigger);

  // Set up Lenis smooth scrolling and keep it in sync with GSAP's ScrollTrigger
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis();
    lenisRef.current = lenis;
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis off GSAP's ticker so both use the same animation loop
    const update = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(update);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // Prevent background scroll while the mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      lenisRef.current?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenisRef.current?.start();
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Intercept anchor clicks so Lenis handles the scroll (with an offset for the fixed nav)
  const handleNavClick = useCallback((e) => {
    const target = e.currentTarget.getAttribute("href");
    if (!target || !target.startsWith("#")) return;
    const id = target.slice(1);
    const section =
      document.getElementById(id) || document.querySelector(target);
    if (!section) return;
    e.preventDefault();

    setMenuOpen(false);
    document.body.style.overflow = "";
    lenisRef.current?.start();

    const scrollTarget = getScrollTarget(section);

    // Wait for the mobile menu to collapse so nav height is measured correctly
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToElement(scrollTarget, { force: true });
      });
    });
  }, []);

  useEffect(() => {
    const navEl = navBar.current;
    if (!navEl) return;
    const anchors = navEl.querySelectorAll('a[href^="#"]');
    anchors.forEach((a) => a.addEventListener("click", handleNavClick));

    return () => {
      anchors.forEach((a) => a.removeEventListener("click", handleNavClick));
    };
  }, [handleNavClick]);

  // Slide the nav bar down from off-screen on load
  useEffect(() => {
    if (!navBar.current) return;

    if (prefersReducedMotion()) {
      gsap.set(navBar.current, { y: 0 });
      return;
    }

    const timeline = gsap.timeline();
    timeline.to(navBar.current, {
      y: 0,
      duration: 3,
      delay: 0.5,
      ease: "power4.inOut",
    });

    return () => timeline.kill();
  }, []);

  // Switch to the dark theme while the "works" section is on screen
  useEffect(() => {
    const section = sectionRefs.find((s) => s && s.id === "works");
    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top 35%",
      end: "bottom 40%",
      animation: gsap
        .timeline({ defaults: { duration: 0.8, ease: "power2.out" } })
        .to(navBar.current, { color: "#DDDDD5", backgroundColor: "#0E0E0C" })
        .to(cta.current, { backgroundColor: "#D1D1C7", color: "#0E0E0C" }, 0)
        .to(menu.current, { backgroundColor: "rgba(14, 14, 12, 0.85)" }, 0)
        .to(".bg-secondary-100", { backgroundColor: "#0E0E0C" }, 0),
      toggleActions: "restart reverse restart reverse",
      onToggle: (self) =>
        document.documentElement.classList.toggle("theme-dark", self.isActive),
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
      document.documentElement.classList.remove("theme-dark");
    };
  }, [sectionRefs]);

  return (
    <header
      ref={navBar}
      className="fixed top-0 z-50 flex w-full -translate-y-full items-center justify-between bg-secondary-100 px-5 py-5"
    >
      <div className="min-w-0 max-w-[52%] shrink sm:max-w-none">
        <div className="flex items-start space-x-3 text-body-4 text-secondary-700">
          <span
            className="blink-slow mt-1 inline-block h-3 w-3 shrink-0 rounded-full border border-white bg-lime-400"
            aria-hidden="true"
          ></span>
          <div className="leading-tight">
            <div className="font-bold">
              <span className="lg:hidden">MS @ ASU</span>
              <span className="hidden lg:inline">Masters Student @ ASU</span>
            </div>
            <div className="text-sm font-light italic leading-tight text-secondary-500 lg:hidden">
              Data Science,
              <br />
              Analytics,
              <br />& Engineering
            </div>
            <div className="hidden whitespace-nowrap text-sm font-light italic text-secondary-500 lg:inline-block">
              Data Science, Analytics, & Engineering
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-1/2 z-50 -translate-x-1/2 transform">
        <a href="#hero" aria-label="Logo" className="hover-grow inline-block">
          <svg
            ref={logo}
            width="50"
            height="45"
            viewBox="0 0 36 14"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              xmlns="http://www.w3.org/2000/svg"
              d="M2.96591 12.0852C2.5 12.0852 2.07102 11.9631 1.67898 11.7188C1.28977 11.4744 0.977273 11.1037 0.741477 10.6065C0.508523 10.1094 0.392045 9.48295 0.392045 8.72727C0.392045 7.9375 0.514205 7.29545 0.758523 6.80114C1.00568 6.30682 1.32386 5.9446 1.71307 5.71449C2.10511 5.48438 2.51705 5.36932 2.94886 5.36932C3.27273 5.36932 3.55682 5.42614 3.80114 5.53977C4.04545 5.65057 4.25 5.79972 4.41477 5.98722C4.57955 6.17187 4.70455 6.375 4.78977 6.59659H4.82386V3.27273H7.17614V12H4.84091V10.9261H4.78977C4.69886 11.1477 4.56818 11.3466 4.39773 11.5227C4.23011 11.696 4.02557 11.8338 3.78409 11.9361C3.54545 12.0355 3.27273 12.0852 2.96591 12.0852ZM3.83523 10.2784C4.05114 10.2784 4.2358 10.2159 4.3892 10.0909C4.54545 9.96307 4.66477 9.78409 4.74716 9.55398C4.83239 9.32102 4.875 9.04545 4.875 8.72727C4.875 8.40341 4.83239 8.12642 4.74716 7.89631C4.66477 7.66335 4.54545 7.4858 4.3892 7.36364C4.2358 7.23864 4.05114 7.17614 3.83523 7.17614C3.61932 7.17614 3.43466 7.23864 3.28125 7.36364C3.13068 7.4858 3.0142 7.66335 2.93182 7.89631C2.85227 8.12642 2.8125 8.40341 2.8125 8.72727C2.8125 9.05114 2.85227 9.32955 2.93182 9.5625C3.0142 9.79261 3.13068 9.97017 3.28125 10.0952C3.43466 10.2173 3.61932 10.2784 3.83523 10.2784ZM11.4844 12.1193C10.7741 12.1193 10.1662 11.9787 9.66051 11.6974C9.15483 11.4134 8.76705 11.0185 8.49716 10.5128C8.22727 10.0043 8.09233 9.41477 8.09233 8.74432C8.09233 8.07386 8.22727 7.4858 8.49716 6.98011C8.76705 6.47159 9.15483 6.0767 9.66051 5.79545C10.1662 5.51136 10.7741 5.36932 11.4844 5.36932C12.1946 5.36932 12.8026 5.51136 13.3082 5.79545C13.8139 6.0767 14.2017 6.47159 14.4716 6.98011C14.7415 7.4858 14.8764 8.07386 14.8764 8.74432C14.8764 9.41477 14.7415 10.0043 14.4716 10.5128C14.2017 11.0185 13.8139 11.4134 13.3082 11.6974C12.8026 11.9787 12.1946 12.1193 11.4844 12.1193ZM11.5014 10.3807C11.7003 10.3807 11.8722 10.3139 12.017 10.1804C12.1619 10.0469 12.2741 9.85653 12.3537 9.60938C12.4332 9.36222 12.473 9.06818 12.473 8.72727C12.473 8.38352 12.4332 8.08949 12.3537 7.84517C12.2741 7.59801 12.1619 7.40767 12.017 7.27415C11.8722 7.14062 11.7003 7.07386 11.5014 7.07386C11.2912 7.07386 11.1108 7.14062 10.9602 7.27415C10.8097 7.40767 10.6946 7.59801 10.6151 7.84517C10.5355 8.08949 10.4957 8.38352 10.4957 8.72727C10.4957 9.06818 10.5355 9.36222 10.6151 9.60938C10.6946 9.85653 10.8097 10.0469 10.9602 10.1804C11.1108 10.3139 11.2912 10.3807 11.5014 10.3807ZM21.8139 7.58523H19.6491C19.6378 7.4517 19.5909 7.33665 19.5085 7.24006C19.4261 7.14347 19.3196 7.0696 19.1889 7.01847C19.0611 6.96449 18.919 6.9375 18.7628 6.9375C18.5611 6.9375 18.3878 6.97443 18.2429 7.0483C18.098 7.12216 18.027 7.22727 18.0298 7.36364C18.027 7.46023 18.0682 7.54972 18.1534 7.6321C18.2415 7.71449 18.4105 7.77841 18.6605 7.82386L19.9901 8.0625C20.6605 8.18466 21.1591 8.39062 21.4858 8.6804C21.8153 8.96733 21.9815 9.35227 21.9844 9.83523C21.9815 10.3011 21.8423 10.706 21.5668 11.0497C21.294 11.3906 20.9205 11.6548 20.446 11.8423C19.9744 12.027 19.4361 12.1193 18.831 12.1193C17.831 12.1193 17.0483 11.9148 16.483 11.5057C15.9205 11.0966 15.6065 10.5568 15.5412 9.88636H17.8764C17.9077 10.0937 18.0099 10.2543 18.1832 10.3679C18.3594 10.4787 18.581 10.5341 18.848 10.5341C19.0639 10.5341 19.2415 10.4972 19.3807 10.4233C19.5227 10.3494 19.5952 10.2443 19.598 10.108C19.5952 9.98295 19.5327 9.88352 19.4105 9.80966C19.2912 9.7358 19.1037 9.67614 18.848 9.63068L17.6889 9.42614C17.0213 9.30966 16.5213 9.08807 16.1889 8.76136C15.8565 8.43466 15.6918 8.0142 15.6946 7.5C15.6918 7.04545 15.8111 6.66051 16.0526 6.34517C16.2969 6.02699 16.6449 5.78551 17.0966 5.62074C17.5511 5.45312 18.0895 5.36932 18.7116 5.36932C19.6577 5.36932 20.4034 5.56534 20.9489 5.95739C21.4972 6.34943 21.7855 6.89205 21.8139 7.58523ZM24.7095 12.1023C24.2919 12.1023 23.9226 12.0341 23.6016 11.8977C23.2834 11.7585 23.0334 11.5483 22.8516 11.267C22.6697 10.9858 22.5788 10.6278 22.5788 10.1932C22.5788 9.83523 22.6399 9.52983 22.7621 9.27699C22.8842 9.02131 23.0547 8.8125 23.2734 8.65057C23.4922 8.48864 23.7464 8.36506 24.0362 8.27983C24.3288 8.1946 24.6442 8.1392 24.9822 8.11364C25.3487 8.08523 25.6428 8.05114 25.8643 8.01136C26.0888 7.96875 26.2507 7.91051 26.3501 7.83665C26.4496 7.75994 26.4993 7.65909 26.4993 7.53409V7.51705C26.4993 7.34659 26.4339 7.21591 26.3033 7.125C26.1726 7.03409 26.005 6.98864 25.8004 6.98864C25.576 6.98864 25.3928 7.03835 25.2507 7.13778C25.1115 7.23437 25.0277 7.38352 24.9993 7.58523H22.8345C22.8629 7.1875 22.9893 6.82102 23.2138 6.4858C23.4411 6.14773 23.772 5.87784 24.2067 5.67614C24.6413 5.47159 25.1839 5.36932 25.8345 5.36932C26.3033 5.36932 26.7237 5.42472 27.0959 5.53551C27.468 5.64347 27.7848 5.79545 28.0462 5.99148C28.3075 6.18466 28.5064 6.41193 28.6428 6.6733C28.782 6.93182 28.8516 7.21307 28.8516 7.51705V12H26.6527V11.0795H26.6016C26.4709 11.3239 26.3118 11.5213 26.1243 11.6719C25.9396 11.8224 25.728 11.9318 25.4893 12C25.2536 12.0682 24.9936 12.1023 24.7095 12.1023ZM25.4766 10.6193C25.6555 10.6193 25.8232 10.5824 25.9794 10.5085C26.1385 10.4347 26.2678 10.3281 26.3672 10.1889C26.4666 10.0497 26.5163 9.88068 26.5163 9.68182V9.13636C26.4538 9.16193 26.3871 9.18608 26.3161 9.20881C26.2479 9.23153 26.174 9.25284 26.0945 9.27273C26.0178 9.29261 25.9354 9.31108 25.8473 9.32812C25.7621 9.34517 25.6726 9.3608 25.5788 9.375C25.397 9.40341 25.2479 9.45028 25.1314 9.51562C25.0178 9.57812 24.9325 9.65625 24.8757 9.75C24.8217 9.84091 24.7947 9.94318 24.7947 10.0568C24.7947 10.2386 24.8587 10.3778 24.9865 10.4744C25.1143 10.571 25.2777 10.6193 25.4766 10.6193Z"
              fill="currentColor"
            />
            <g>
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M31.5 0C31.6188 1.88159 33.1184 3.38118 35 3.5C33.1184 3.61883 31.6188 5.1184 31.5 7C31.3812 5.1184 29.8816 3.61883 28 3.5C29.8816 3.38118 31.3812 1.88159 31.5 0Z"
                fill="currentColor"
              />
            </g>
          </svg>
        </a>
      </div>
      <nav className="relative z-[60] shrink-0 font-grotesk text-body-3">
        <div className="hidden items-center space-x-4 text-sm lg:flex xl:space-x-7 xl:text-base">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="group relative">
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 h-[0.125em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
            </a>
          ))}
          <a
            ref={cta}
            className="button group relative hidden hover:bg-transparent xl:block"
            href="#contact"
          >
            <span className="relative w-fit">
              <span className="absolute bottom-2 h-[0.15em] w-0 bg-secondary-700 opacity-90 duration-300 ease-out group-hover:w-full"></span>
              <span>Let’s Connect.</span>
            </span>
          </a>
        </div>

        {/* Hamburger button (mobile) that morphs into an X when open */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          ></span>
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          ></span>
        </button>
      </nav>

      <div
        ref={menu}
        id="mobile-menu"
        className={`absolute left-0 top-full w-full overflow-hidden bg-secondary-100/80 shadow-lg backdrop-blur-sm transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-end space-y-4 px-5 pb-6 pt-2 text-right font-grotesk text-body-3">
          {/* Links stagger in when opening and out in reverse when closing */}
          {[...navLinks, { href: "#contact", label: "contact" }].map(
            (link, index, arr) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  transitionDelay: `${
                    (menuOpen ? index : arr.length - 1 - index) * 70
                  }ms`,
                }}
                className={`group relative w-fit transform transition-all duration-300 ease-out ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-4 opacity-0"
                }`}
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 h-[0.125em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
              </a>
            ),
          )}
        </div>
      </div>
    </header>
  );
}
