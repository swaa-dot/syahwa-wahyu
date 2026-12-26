"use client";

import { useEffect, useRef } from "react";

// Page-wide effects:
// - reveals [data-reveal] elements as they enter the screen (sets data-in, which React never overwrites)
// - an impact burst when you click or tap a control
// - a small speech bubble beside the mouse, with text from data-cursor
export default function Effects() {
  const bubble = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.dataset.in = "";
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function onClick(e) {
      if (!e.clientX && !e.clientY) return; // keyboard clicks
      if (!e.target.closest?.("a, button")) return;
      const el = document.createElement("i");
      el.className = "impact";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.addEventListener("animationend", () => el.remove(), { once: true });
      document.body.append(el);
    }
    addEventListener("click", onClick);
    return () => removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const el = bubble.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    function onMove(e) {
      x = e.clientX;
      y = e.clientY;
      raf ||= requestAnimationFrame(() => {
        raf = 0;
        el.style.transform = `translate3d(${x + 18}px, ${y - 44}px, 0)`;
      });
    }
    function onOver(e) {
      const text = e.target.closest?.("[data-cursor]")?.dataset.cursor;
      if (text) el.firstChild.textContent = text;
      el.classList.toggle("bubble--on", !!text);
    }
    const onLeave = () => el.classList.remove("bubble--on");
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="bubble" ref={bubble} aria-hidden="true">
      <span />
    </div>
  );
}
