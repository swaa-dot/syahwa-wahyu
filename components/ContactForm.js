"use client";

import { useRef, useState } from "react";

// Form tanpa server: saat dikirim, membuka aplikasi email dengan isi yang sudah terisi.
// Microinteraction: label mengambang, garis bawah tumbuh, getar saat salah, tombol berubah jadi centang.
export default function ContactForm({ email }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [errors, setErrors] = useState({});
  const form = useRef(null);

  function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const from = String(data.get("email") || "").trim();
    const msg = String(data.get("message") || "").trim();
    const next = {};
    if (!name) next.name = "Nama belum diisi";
    if (!/^\S+@\S+\.\S+$/.test(from)) next.email = "Format email belum benar";
    if (msg.length < 10) next.message = "Pesan minimal 10 karakter";
    setErrors(next);
    if (Object.keys(next).length) {
      const el = form.current;
      el.classList.remove("cform--shake");
      void el.offsetWidth;
      el.classList.add("cform--shake");
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(`Halo dari ${name}`);
    const body = encodeURIComponent(`${msg}\n\n${name}\n${from}`);
    setTimeout(() => {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4000);
    }, 900);
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate ref={form}>
      {[
        { id: "name", label: "Nama kamu", type: "text", auto: "name" },
        { id: "email", label: "Email", type: "email", auto: "email" },
      ].map((f) => (
        <div className={`field ${errors[f.id] ? "field--err" : ""}`} key={f.id}>
          <input
            id={f.id}
            name={f.id}
            type={f.type}
            autoComplete={f.auto}
            placeholder=" "
            aria-invalid={!!errors[f.id]}
            aria-describedby={errors[f.id] ? `${f.id}-err` : undefined}
          />
          <label htmlFor={f.id}>{f.label}</label>
          <span className="field__line" aria-hidden="true" />
          {errors[f.id] && (
            <span className="field__err mono" id={`${f.id}-err`}>
              {errors[f.id]}
            </span>
          )}
        </div>
      ))}
      <div className={`field field--area ${errors.message ? "field--err" : ""}`}>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder=" "
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-err" : undefined}
        />
        <label htmlFor="message">Ceritakan proyekmu</label>
        <span className="field__line" aria-hidden="true" />
        {errors.message && (
          <span className="field__err mono" id="message-err">
            {errors.message}
          </span>
        )}
      </div>

      <button type="submit" className={`send send--${status}`} disabled={status === "sending"} data-magnetic="0.2">
        <span className="send__text">
          {status === "sent" ? "Email dibuka" : status === "sending" ? "Mengirim" : "Kirim pesan"}
        </span>
        <span className="send__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path className="send__arrow" d="M5 12h14M13 6l6 6-6 6" />
            <circle className="send__spin" cx="12" cy="12" r="8" />
            <path className="send__check" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      </button>
      <p className="sr-only" aria-live="polite">
        {status === "sent" ? "Aplikasi email dibuka dengan pesanmu." : ""}
      </p>
    </form>
  );
}
