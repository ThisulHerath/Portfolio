import { useEffect, useRef } from "react";
import "./InteractionLayer.css";

export default function InteractionLayer({ activeSection }) {
  const effectsRef = useRef(null);
  const progressRef = useRef(null);
  const percentageRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    let scrollFrame = 0;
    let scrollIdleTimer = 0;
    let previousScrollY = window.scrollY;
    let previousTime = performance.now();
    let scrollEnergy = 0;
    let maxScroll = 1;
    let scrolling = false;

    const createRipple = (event) => {
      if (
        event.button !== 0 ||
        event.pointerType !== "mouse" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !effectsRef.current
      ) return;
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      effectsRef.current.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    const updateScroll = () => {
      if (!scrolling) {
        scrolling = true;
        root.classList.add("is-scrolling");
        window.dispatchEvent(new Event("portfolio-scroll-start"));
      }
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        scrolling = false;
        root.classList.remove("is-scrolling");
        scrollEnergy = 0;
        root.style.setProperty("--scroll-energy", "0");
        root.style.setProperty("--scroll-shift", "0px");
        window.dispatchEvent(new Event("portfolio-scroll-end"));
      }, 140);
      if (scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        const now = performance.now();
        const deltaY = window.scrollY - previousScrollY;
        const deltaTime = Math.max(now - previousTime, 16);
        const velocity = deltaY / deltaTime;
        scrollEnergy += (Math.min(Math.abs(velocity) / 2.2, 1) - scrollEnergy) * 0.32;
        const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        root.style.setProperty("--page-progress", progress.toFixed(4));
        root.style.setProperty("--page-parallax", `${Math.round(progress * -130)}px`);
        root.style.setProperty("--signal-parallax", `${Math.round(progress * -46)}px`);
        root.style.setProperty("--scroll-energy", scrollEnergy.toFixed(3));
        root.style.setProperty("--scroll-shift", `${Math.sign(deltaY) * Math.min(Math.abs(velocity) * 4, 9)}px`);
        progressRef.current?.style.setProperty("--hud-progress", progress);
        if (percentageRef.current) percentageRef.current.textContent = `${String(Math.round(progress * 100)).padStart(3, "0")}%`;
        previousScrollY = window.scrollY;
        previousTime = now;
        scrollFrame = 0;
      });
    };

    const updateMetrics = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };

    const sizeObserver = new ResizeObserver(updateMetrics);
    sizeObserver.observe(document.body);
    window.addEventListener("pointerdown", createRipple, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    updateMetrics();
    updateScroll();

    return () => {
      window.removeEventListener("pointerdown", createRipple);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateMetrics);
      sizeObserver.disconnect();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      window.clearTimeout(scrollIdleTimer);
      root.classList.remove("is-scrolling");
    };
  }, []);

  return (
    <div className="interaction-layer" aria-hidden="true">
      <div ref={effectsRef} className="click-effects" />
      <div className="scroll-lens"><i /><i /></div>
      <div className="scroll-hud">
        <span>{activeSection.toUpperCase()}</span>
        <div ref={progressRef} className="hud-track"><i /></div>
        <strong ref={percentageRef}>000%</strong>
      </div>
      <div className="interface-stamp">
        <span>TH / INTERFACE</span>
        <i />
        <span>AI.SYS.01</span>
      </div>
    </div>
  );
}
