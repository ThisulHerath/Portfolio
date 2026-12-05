let activeScrollFrame = 0;
let activeScrollCleanup = null;

const easeInOutQuint = (progress) => (
  progress < 0.5
    ? 16 * progress ** 5
    : 1 - ((-2 * progress + 2) ** 5) / 2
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

  // Resolve deferred section sizes before calculating a long navigation jump.
  // Once a section has been visited it can remain rendered, while sections
  // farther down the page still benefit from content-visibility: auto.
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const targetIndex = sections.indexOf(target);
  sections.slice(0, targetIndex + 1).forEach((section) => {
    if (window.getComputedStyle(section).contentVisibility === "auto") {
      section.style.contentVisibility = "visible";
    }
  });

  cancelActiveScroll();

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 68);
  const start = window.scrollY;
  const distance = destination - start;

  if (reducedMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, destination);
    return;
  }

  const duration = Math.min(1100, Math.max(480, 360 + Math.sqrt(Math.abs(distance)) * 8));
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
    window.scrollTo(0, start + distance * easeInOutQuint(progress));

    if (progress < 1) activeScrollFrame = window.requestAnimationFrame(step);
    else finish();
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}
