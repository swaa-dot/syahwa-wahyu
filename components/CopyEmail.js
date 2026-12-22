"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="mail">
      <a href={`mailto:${email}`} className="mail__link" data-cursor="tulis">
        <span className="mail__roll roll">
          <span data-text={email}>{email}</span>
        </span>
      </a>
      <button type="button" className={`mail__copy ${copied ? "is-copied" : ""}`} onClick={copy} data-magnetic="0.3">
        <span className="mono">{copied ? "Tersalin ✓" : "Salin"}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Alamat email tersalin" : ""}
      </span>
    </div>
  );
}
