let lenisInstance = null;

export function setLenis(lenis) {
  lenisInstance = lenis;
}

export function getScrollOffset() {
  const nav = document.querySelector("header");
  const navHeight = nav?.getBoundingClientRect().height ?? 96;
  return -(navHeight + 16);
}

export function scrollToElement(el, { duration = 2 } = {}) {
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, {
      offset: getScrollOffset(),
      duration,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    });
    return;
  }

  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
