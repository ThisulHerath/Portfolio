import { useEffect, useRef } from "react";
import "./InteractionLayer.css";

export default function InteractionLayer({ activeSection }) {
  const effectsRef = useRef(null);
  const lensRef = useRef(null);
  const progressRef = useRef(null);
  const percentageRef = useRef(null);

  useEffect(() => {
    const navProgress = document.querySelector(".scroll-progress");
    const auroraField = document.querySelector(".aurora-field");
    const signalLanes = document.querySelector(".signal-lanes");
    const nativeTimeline = CSS.supports("animation-timeline: scroll(root block)");
    const desktop = window.matchMedia("(min-width: 901px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scrollFrame = 0;
    let scrollIdleTimer = 0;
    let previousScrollY = window.scrollY;
    let previousTime = performance.now();
    let scrollEnergy = 0;
    let maxScroll = 1;
    let lastPercentage = -1;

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

    const renderScroll = (now) => {
      scrollFrame = 0;
      const y = window.scrollY;
      const progress = Math.min(Math.max(y / maxScroll, 0), 1);
      if (!nativeTimeline) {
        navProgress?.style.setProperty("--page-progress", progress);
        auroraField?.style.setProperty("--page-parallax", `${Math.round(progress * -130)}px`);
        signalLanes?.style.setProperty("--signal-parallax", `${Math.round(progress * -46)}px`);
        if (desktop.matches) progressRef.current?.style.setProperty("--hud-progress", progress);
      }
      if (!desktop.matches) return;

      const percentage = Math.round(progress * 100);
      if (percentage !== lastPercentage && percentageRef.current) {
        percentageRef.current.textContent = `${String(percentage).padStart(3, "0")}%`;
        lastPercentage = percentage;
      }
      const velocity = (y - previousScrollY) / Math.max(now - previousTime, 16);
      previousScrollY = y;
      previousTime = now;
      scrollEnergy += (Math.min(Math.abs(velocity) / 2.2, 1) - scrollEnergy) * 0.32;
      lensRef.current?.style.setProperty("--scroll-energy", scrollEnergy.toFixed(3));
      lensRef.current?.style.setProperty("--scroll-shift", `${Math.sign(velocity) * Math.min(Math.abs(velocity) * 4, 9)}px`);
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        scrollEnergy = 0;
        lensRef.current?.style.setProperty("--scroll-energy", "0");
        lensRef.current?.style.setProperty("--scroll-shift", "0px");
      }, 140);
    };

    const updateScroll = () => {
      if (scrollFrame || (nativeTimeline && !desktop.matches)) return;
      scrollFrame = requestAnimationFrame(renderScroll);
    };

    const updateMetrics = () => {
      maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      updateScroll();
    };

    const sizeObserver = new ResizeObserver(updateMetrics);
    sizeObserver.observe(document.body);
    window.addEventListener("pointerdown", createRipple, { passive: true });
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    updateMetrics();
    desktop.addEventListener("change", updateScroll);

    return () => {
      window.removeEventListener("pointerdown", createRipple);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateMetrics);
      desktop.removeEventListener("change", updateScroll);
      sizeObserver.disconnect();
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      window.clearTimeout(scrollIdleTimer);
    };
  }, []);

  return (
    <div className="interaction-layer" aria-hidden="true">
      <div ref={effectsRef} className="click-effects" />
      <div ref={lensRef} className="scroll-lens"><i /><i /></div>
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
