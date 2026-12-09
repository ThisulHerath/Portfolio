let activeScrollFrame = 0;
let activeScrollCleanup = null;

const easeInOutCubic = (progress) => (
  progress < 0.5
    ? 4 * progress ** 3
    : 1 - ((-2 * progress + 2) ** 3) / 2
);

function cancelActiveScroll() {
  if (activeScrollFrame) window.cancelAnimationFrame(activeScrollFrame);
  activeScrollFrame = 0;
  document.documentElement.classList.remove("programmatic-scroll");
  activeScrollCleanup?.();
  activeScrollCleanup = null;
}

export function smoothScrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;

  // Measure deferred sections for an exact destination, then immediately return
  // them to content-visibility:auto so a long jump does not make the page heavy.
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const targetIndex = sections.indexOf(target);
  const measuredSections = sections.slice(0, targetIndex + 1).map((section) => {
    const inlineVisibility = section.style.contentVisibility;
    section.style.contentVisibility = "visible";
    return { section, inlineVisibility };
  });

  cancelActiveScroll();

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 68);
  measuredSections.forEach(({ section, inlineVisibility }) => {
    if (inlineVisibility) section.style.contentVisibility = inlineVisibility;
    else section.style.removeProperty("content-visibility");
  });
  const start = window.scrollY;
  const distance = destination - start;

  if (reducedMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, destination);
    return;
  }

  const duration = Math.min(900, Math.max(420, 320 + Math.sqrt(Math.abs(distance)) * 6));
  const startedAt = performance.now();
  root.classList.add("programmatic-scroll");

  const stopOnInput = () => cancelActiveScroll();
  const interruptEvents = ["wheel", "touchstart", "pointerdown", "keydown"];
  interruptEvents.forEach((eventName) => window.addEventListener(eventName, stopOnInput, { once: true, passive: true }));
  activeScrollCleanup = () => {
    interruptEvents.forEach((eventName) => window.removeEventListener(eventName, stopOnInput));
  };

  const finish = () => {
    activeScrollFrame = 0;
    root.classList.remove("programmatic-scroll");
    activeScrollCleanup?.();
    activeScrollCleanup = null;
  };

  const step = (time) => {
    const progress = Math.min((time - startedAt) / duration, 1);
    window.scrollTo(0, start + distance * easeInOutCubic(progress));

    if (progress < 1) activeScrollFrame = window.requestAnimationFrame(step);
    else finish();
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}
