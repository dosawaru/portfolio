let lenisInstance = null;

export function setLenis(lenis) {
  lenisInstance = lenis;
}

export function startScroll() {
  lenisInstance?.start();
}

export function getScrollOffset() {
  const nav = document.querySelector("header");
  const navHeight = nav?.getBoundingClientRect().height ?? 96;
  const gap = 24;
  return -(navHeight + gap);
}

export function getScrollTarget(section) {
  if (!section) return null;
  return section.querySelector(".section-heading") ?? section;
}

export function scrollToElement(el, { duration = 2, force = false } = {}) {
  if (!el) return;

  const offset = getScrollOffset();

  if (lenisInstance) {
    lenisInstance.scrollTo(el, {
      offset,
      duration,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      force,
    });
    return;
  }

  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
}
