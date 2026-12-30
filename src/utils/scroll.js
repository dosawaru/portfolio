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

export function scrollToElement(el, { force = false } = {}) {
  if (!el) return;

  const offset = getScrollOffset();
  const distance = el.getBoundingClientRect().top + offset;
  const top = window.scrollY + distance;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, {
      offset,
      // longer trips get more time
      duration: Math.min(0.9 + Math.abs(distance) / 8000, 2.5),
      easing: (t) => 1 - Math.pow(1 - t, 3),
      force,
      userData: { jumpTarget: top },
    });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}

// true while a nav jump is running that will land outside this range
export function isPassing(start, end) {
  if (lenisInstance?.isScrolling !== "smooth") return false;
  const { jumpTarget } = lenisInstance.userData;
  return jumpTarget !== undefined && (jumpTarget < start || jumpTarget > end);
}

// moves with no animation
export function jumpToPosition(top) {
  if (lenisInstance) {
    // the page height just changed, so lenis needs the new limit first
    lenisInstance.resize();
    lenisInstance.scrollTo(top, { immediate: true, force: true });
    return;
  }

  window.scrollTo(0, top);
}

export function scrollToPosition(top, { duration = 0.9 } = {}) {
  if (lenisInstance) {
    lenisInstance.scrollTo(top, {
      duration,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    return;
  }

  window.scrollTo({ top, behavior: "smooth" });
}
