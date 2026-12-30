// scroll speeds in px per ms
const SLOW = 1;
const FAST = 3;
const MAX_TIME_SCALE = 4;

let speed = 0;
let lastY = 0;
let lastTime = 0;
let tracking = false;

function trackSpeed() {
  if (tracking) return;
  tracking = true;
  lastY = window.scrollY;
  lastTime = performance.now();

  window.addEventListener(
    "scroll",
    () => {
      const now = performance.now();
      const elapsed = now - lastTime;
      if (elapsed < 8) return;
      speed = Math.abs(window.scrollY - lastY) / elapsed;
      lastY = window.scrollY;
      lastTime = now;
    },
    { passive: true },
  );
}

const getSpeed = () => (performance.now() - lastTime > 150 ? 0 : speed);

export function isTouchDevice() {
  return window.matchMedia("(hover: none), (pointer: coarse)").matches;
}

// Plays the animation once when the trigger's top passes a line on screen.
// `line` is that line's distance from the top of the screen, in px.
// Touch screens start before the trigger is visible, and fast scrolling
// shortens or skips the animation so nobody lands on a blank section.
export function revealOnScroll(trigger, animation, line) {
  trackSpeed();
  animation.pause(0);

  const offset = isTouchDevice()
    ? 25
    : -Math.max(0, (1 - line / window.innerHeight) * 100);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const current = getSpeed();
      const isAbove = entry.boundingClientRect.bottom < 0;
      if (isAbove || current >= FAST) {
        animation.progress(1);
        return;
      }

      const ratio = Math.max(0, (current - SLOW) / (FAST - SLOW));
      animation.timeScale(1 + ratio * (MAX_TIME_SCALE - 1)).play();
    },
    // the tall top margin also catches triggers a fast scroll jumped over
    { rootMargin: `100000px 0px ${offset}% 0px` },
  );
  observer.observe(trigger);

  return () => {
    observer.disconnect();
    animation.kill();
  };
}
