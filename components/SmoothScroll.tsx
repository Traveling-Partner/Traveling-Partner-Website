"use client";

import { useEffect } from "react";

/** Eases wheel and trackpad scrolling. Touch, keyboard, and scrollbars stay native. */
export default function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let target = window.scrollY;
    let current = window.scrollY;
    let frame = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, root.scrollHeight - window.innerHeight);

    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.6) {
        current = target;
        window.scrollTo(0, current);
        running = false;
        return;
      }
      window.scrollTo(0, current);
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = window.requestAnimationFrame(tick);
    };

    const scrollsInside = (startNode: EventTarget | null) => {
      let node = startNode instanceof Element ? startNode : null;
      while (node && node !== document.body) {
        const style = window.getComputedStyle(node);
        const canY = style.overflowY === "auto" || style.overflowY === "scroll";
        if (canY && node.scrollHeight > node.clientHeight + 2) return true;
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (event: WheelEvent) => {
      if (media.matches || event.ctrlKey || scrollsInside(event.target)) return;
      event.preventDefault();
      const line = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = Math.min(maxScroll(), Math.max(0, target + event.deltaY * line));
      start();
    };

    const onScroll = () => {
      if (running) return;
      target = window.scrollY;
      current = window.scrollY;
    };

    const onMotion = () => {
      root.classList.toggle("tp-smooth", !media.matches);
    };

    onMotion();
    media.addEventListener("change", onMotion);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      root.classList.remove("tp-smooth");
      media.removeEventListener("change", onMotion);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
