import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../utils/motion.js";
import {
  isPassing,
  jumpToPosition,
  scrollToPosition,
} from "../../utils/scroll.js";

gsap.registerPlugin(ScrollTrigger);

const PIN_QUERY =
  "(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const PIN_SCREENS = 1.6;
const PIN_HOLD = 0.08;

const getNavHeight = () =>
  document.querySelector("header")?.offsetHeight ?? 96;

const pillClass =
  "flex items-center justify-center rounded-full border border-secondary-600 px-5 py-1.5 text-body-3 font-medium";

function ArrowButton({ direction, disabled, onClick }) {
  const isNext = direction === "next";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isNext ? "Next moment" : "Previous moment"}
      aria-disabled={disabled}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-secondary-600 text-secondary-600 transition duration-300 ${
        disabled ? "opacity-30" : "hover:bg-secondary-600 hover:text-secondary-100"
      }`}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={isNext ? "M5 12h14M13 6l6 6-6 6" : "M19 12H5M11 6l-6 6 6 6"} />
      </svg>
    </button>
  );
}

function JourneyVideo({ src, poster, label }) {
  const video = useRef(null);
  const wantsToPlay = useRef(!prefersReducedMotion());
  const [playing, setPlaying] = useState(false);

  const play = () => video.current.play().catch(() => {});

  useEffect(() => {
    const el = video.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (entry.intersectionRatio >= 0.4 && wantsToPlay.current) play();
      },
      { threshold: [0, 0.4] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    wantsToPlay.current = video.current.paused;
    if (wantsToPlay.current) play();
    else video.current.pause();
  };

  return (
    <div className="relative h-full w-full">
      <video
        ref={video}
        src={src}
        poster={poster}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover duration-700 ease-in-out group-hover:scale-105"
      />
      <button
        type="button"
        onClick={toggle}
        onPointerDown={(e) => e.stopPropagation()}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white transition duration-300 hover:bg-black/80"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={playing ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </div>
  );
}

export default function ProjectJourney({
  name,
  type,
  year,
  tools,
  status,
  link,
  moments,
}) {
  const article = useRef(null);
  const trigger = useRef(null);
  const [pinned, setPinned] = useState(false);
  const strip = useRef(null);
  const drag = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setEdges((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  }, []);

  useEffect(() => {
    const el = strip.current;
    updateEdges();
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(el);
    };
  }, [updateEdges]);

  useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const check = () => {
      const room = window.innerHeight - getNavHeight();
      setPinned(query.matches && article.current.offsetHeight <= room);
    };
    check();
    const observer = new ResizeObserver(check);
    observer.observe(article.current);
    query.addEventListener("change", check);
    window.addEventListener("resize", check);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const el = strip.current;
    gsap.killTweensOf(el);
    el.style.scrollSnapType = "";

    const sync = (self) => {
      const progress = gsap.utils.clamp(
        0,
        1,
        (self.progress - PIN_HOLD) / (1 - 2 * PIN_HOLD),
      );
      // hold still when a nav jump flies past, then settle at the end it exits
      const between = self.progress > 0 && self.progress < 1;
      if (between && isPassing(self.start, self.end)) return;
      el.scrollLeft = progress * (el.scrollWidth - el.clientWidth);
    };

    // read first, because browsers may also adjust the scroll when the height changes
    const scrollBefore = window.scrollY;
    trigger.current = ScrollTrigger.create({
      trigger: article.current,
      start: () => {
        const nav = getNavHeight();
        const spare = window.innerHeight - nav - article.current.offsetHeight;
        return `top ${Math.round(nav + Math.max(spare, 0) / 2)}px`;
      },
      end: () => `+=${Math.round(window.innerHeight * PIN_SCREENS)}`,
      pin: true,
      // has to refresh before the triggers below it
      refreshPriority: 1,
      invalidateOnRefresh: true,
      onUpdate: sync,
      onRefresh: sync,
    });
    ScrollTrigger.refresh();

    // pinning adds scroll distance, so anyone already past it moves by the same amount
    const { start, end } = trigger.current;
    if (scrollBefore > start) jumpToPosition(scrollBefore + end - start);

    // late-loading content shifts the pin start
    let pageHeight = document.body.offsetHeight;
    let timer;
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === pageHeight) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        ScrollTrigger.refresh();
        pageHeight = document.body.offsetHeight;
      }, 100);
    });
    observer.observe(document.body);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      const { start, end, progress } = trigger.current;
      const scrollBefore = window.scrollY;
      trigger.current.kill();
      trigger.current = null;
      ScrollTrigger.refresh();
      if (progress > 0) {
        jumpToPosition(scrollBefore - progress * (end - start));
      }
    };
  }, [pinned]);

  const getStops = () => {
    const el = strip.current;
    const max = el.scrollWidth - el.clientWidth;
    return [...el.children].map((item) => Math.min(item.offsetLeft, max));
  };

  const glideTo = (left) => {
    const el = strip.current;
    if (trigger.current) {
      const { start, end } = trigger.current;
      const progress = left / (el.scrollWidth - el.clientWidth);
      scrollToPosition(
        start + (end - start) * (PIN_HOLD + progress * (1 - 2 * PIN_HOLD)),
      );
      return;
    }
    gsap.killTweensOf(el);
    // scroll snap fights the tween
    el.style.scrollSnapType = "none";
    gsap.to(el, {
      scrollLeft: left,
      duration: prefersReducedMotion() ? 0 : 0.8,
      ease: "power3.out",
      onComplete: () => {
        el.style.scrollSnapType = "";
      },
    });
  };

  const stopGlide = () => {
    gsap.killTweensOf(strip.current);
    strip.current.style.scrollSnapType = "";
  };

  const step = (direction) => {
    const current = strip.current.scrollLeft;
    const stops = getStops();
    const target =
      direction > 0
        ? stops.find((stop) => stop > current + 4)
        : stops.reverse().find((stop) => stop < current - 4);
    if (target !== undefined) glideTo(target);
  };

  const handlePointerDown = (e) => {
    if (pinned) return;
    if (e.pointerType !== "mouse") {
      stopGlide();
      return;
    }
    if (e.button !== 0) return;
    const el = strip.current;
    gsap.killTweensOf(el);
    el.style.scrollSnapType = "none";
    drag.current = {
      startX: e.clientX,
      startLeft: el.scrollLeft,
      lastX: e.clientX,
      lastTime: e.timeStamp,
      velocity: 0,
    };
  };

  const handlePointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    // Capture only once it is a real drag, so a plain click still opens the link
    if (Math.abs(e.clientX - d.startX) > 5) {
      strip.current.setPointerCapture(e.pointerId);
    }
    strip.current.scrollLeft = d.startLeft - (e.clientX - d.startX);
    const elapsed = e.timeStamp - d.lastTime;
    if (elapsed > 0) {
      d.velocity = (d.lastX - e.clientX) / elapsed;
      d.lastX = e.clientX;
      d.lastTime = e.timeStamp;
    }
  };

  const handlePointerEnd = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const velocity = e.timeStamp - d.lastTime > 80 ? 0 : d.velocity;
    const projected = strip.current.scrollLeft + velocity * 200;
    const nearest = getStops().reduce((best, stop) =>
      Math.abs(stop - projected) < Math.abs(best - projected) ? stop : best,
    );
    glideTo(nearest);
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    if (pinned) window.scrollBy(0, e.deltaX);
    else stopGlide();
  };

  const handleKeyDown = (e) => {
    if (!pinned || e.target !== strip.current) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };

  const handleFocus = (e) => {
    if (!pinned || e.target === strip.current) return;
    if (!e.target.matches(":focus-visible")) return;
    const item = e.target.closest("li");
    glideTo(getStops()[[...strip.current.children].indexOf(item)]);
  };

  return (
    <article ref={article}>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="mb-3 flex flex-wrap items-stretch gap-2">
            <p className={`${pillClass} text-secondary-600`}>{year}</p>
            <p className={`${pillClass} leading-relaxed text-secondary-600`}>
              {tools}
            </p>
            {status && (
              <p className={`${pillClass} bg-secondary-600 text-secondary-200`}>
                {status}
              </p>
            )}
          </div>
          <h3 className="text-works-title font-medium uppercase text-accent-400 transition-colors duration-300 [.theme-dark_&]:text-primary-200">
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2"
              >
                {name}
                <svg
                  width="0.8em"
                  height="0.8em"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="[@media(hover:hover)]:hidden"
                >
                  <path d="M6 18L18 6M8 6h10v10" />
                </svg>
              </a>
            ) : (
              name
            )}
          </h3>
          <p className="text-body-2 font-light text-accent-200 transition-colors duration-300 [.theme-dark_&]:text-primary-400">
            {type}
          </p>
        </div>
        <div className="hidden shrink-0 gap-2 sm:flex">
          <ArrowButton
            direction="previous"
            disabled={edges.start}
            onClick={() => step(-1)}
          />
          <ArrowButton
            direction="next"
            disabled={edges.end}
            onClick={() => step(1)}
          />
        </div>
      </div>

      <ol
        ref={strip}
        tabIndex={0}
        aria-label={`${name}: the journey from start to finish`}
        onScroll={updateEdges}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        data-lenis-prevent-horizontal
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`no-scrollbar relative flex select-none gap-5 overscroll-x-contain rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-600 ${
          pinned
            ? "overflow-x-hidden"
            : "snap-x snap-mandatory overflow-x-auto"
        }`}
      >
        {moments.map((moment, index) => (
          <li
            key={moment.title}
            className={`shrink-0 snap-start ${
              moment.video
                ? "w-[86%] sm:w-[67.47%] md:w-[55.73%]"
                : "w-[76%] sm:w-[46%] md:w-[38%]"
            }`}
          >
            <div
              className={`h-[200px] w-full overflow-hidden rounded-xl border border-accent-400 bg-secondary-600 sm:h-auto ${
                moment.video
                  ? "sm:aspect-[2/1]"
                  : "sm:aspect-[15/11]"
              } ${
                link
                  ? "group relative duration-200 ease-linear hover:rounded-3xl"
                  : ""
              }`}
            >
              {moment.video ? (
                <JourneyVideo
                  src={moment.video}
                  poster={moment.img}
                  label={moment.alt}
                />
              ) : moment.img ? (
                <img
                  src={moment.img}
                  alt={moment.alt}
                  draggable="false"
                  className="h-full w-full object-cover duration-700 ease-in-out group-hover:scale-105"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-full items-center justify-center font-general text-title font-bold text-secondary-400"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
              )}
              {/* "img" is what the custom cursor watches; keyboards use the title link */}
              {link && (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  draggable="false"
                  className="img absolute inset-0"
                />
              )}
            </div>
            <h4 className="mt-4 text-body-1 font-medium text-accent-400 transition-colors duration-300 [.theme-dark_&]:text-primary-200">
              {moment.title}
            </h4>
            <p className="mt-1 max-w-[34ch] text-body-2 font-light leading-snug text-accent-200 transition-colors duration-300 [.theme-dark_&]:text-primary-400">
              {moment.text}
            </p>
          </li>
        ))}
      </ol>
    </article>
  );
}
