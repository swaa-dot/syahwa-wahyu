"use client";

import { useEffect, useState } from "react";

// Short opening: speed lines, then two diagonal panels slash away.
export default function Loader() {
  const [phase, setPhase] = useState("run"); // run -> exit -> gone

  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let done = false;
    let gone = 0;

    function finish() {
      if (done) return;
      done = true;
      setPhase("exit");
      root.classList.add("is-ready");
      gone = setTimeout(() => setPhase("gone"), reduce ? 50 : 900);
    }

    let live = true;
    const min = new Promise((r) => setTimeout(r, reduce ? 0 : 300));
    Promise.all([min, document.fonts?.ready]).then(() => live && finish());
    // Never hold the page hostage to a slow font.
    const safety = setTimeout(finish, 2000);

    return () => {
      live = false;
      clearTimeout(safety);
      clearTimeout(gone);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`loader ${phase === "exit" ? "loader--exit" : ""}`} role="status">
      <span className="sr-only">Loading</span>
      <div className="loader__half loader__half--a" />
      <div className="loader__half loader__half--b" />
      <div className="loader__mark" aria-hidden="true">
        <span>SW</span>
      </div>
    </div>
  );
}
