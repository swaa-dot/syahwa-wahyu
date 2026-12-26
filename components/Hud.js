"use client";

import { useEffect, useRef, useState } from "react";

// Fixed navigation: brand, menu button, full-screen menu and a section index on wide screens.
export default function Hud({ links }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((a) => (a === e.target.id ? "" : a));
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    // Keep Tab from reaching the page hidden behind the menu.
    document.querySelectorAll("#main, .footer, .index").forEach((el) => (el.inert = open));
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="hud">
        <a href="#main" className="hud__brand" aria-label="Back to top" onClick={() => setOpen(false)}>
          SW
        </a>
        <button
          type="button"
          ref={button}
          className={`menu-btn ${open ? "menu-btn--open" : ""}`}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
          <span aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>

      <nav className="index" aria-label="Sections">
        {links.map((l) => (
          <a key={l.href} href={l.href} aria-current={active === l.href.slice(1) ? "true" : undefined}>
            <span>{l.label}</span>
            <i aria-hidden="true" />
          </a>
        ))}
      </nav>

      <nav id="menu" className={`menu ${open ? "menu--open" : ""}`} inert={!open} aria-label="Main menu">
        <ol>
          {links.map((l, i) => (
            <li key={l.href} style={{ "--i": i }}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
