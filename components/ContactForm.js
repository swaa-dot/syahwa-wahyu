"use client";

import { useRef, useState } from "react";

// No server and no public email address: the form writes the message, copies it,
// and points the visitor to LinkedIn to send it. Nothing typed here is stored or uploaded.
export default function ContactForm({ profile }) {
  const [status, setStatus] = useState("idle"); // idle | copied | manual
  const [errors, setErrors] = useState({});
  const [text, setText] = useState("");
  const form = useRef(null);

  async function onSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const msg = String(data.get("message") || "").trim();
    const next = {};
    if (!name) next.name = "Enter your name";
    if (msg.length < 10) next.message = "Write at least 10 characters";
    setErrors(next);
    const el = form.current;
    if (Object.keys(next).length) {
      setStatus("idle");
      el.classList.remove("cform--shake");
      void el.offsetWidth;
      el.classList.add("cform--shake");
      el.elements[next.name ? "name" : "message"].focus();
      return;
    }
    const full = `Hi Syahwa, this is ${name}.\n\n${msg}`;
    setText(full);
    try {
      await navigator.clipboard.writeText(full);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  const field = (id) => ({
    id,
    name: id,
    placeholder: " ",
    "aria-invalid": !!errors[id],
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
    onChange: () => status !== "idle" && setStatus("idle"),
  });
  const error = (id) =>
    errors[id] && (
      <span className="field__err" id={`${id}-err`}>
        {errors[id]}
      </span>
    );

  return (
    <form className="cform" onSubmit={onSubmit} noValidate ref={form}>
      <div className={`field ${errors.name ? "field--err" : ""}`}>
        <input type="text" autoComplete="name" {...field("name")} />
        <label htmlFor="name">Your name</label>
        {error("name")}
      </div>
      <div className={`field ${errors.message ? "field--err" : ""}`}>
        <textarea rows={4} {...field("message")} />
        <label htmlFor="message">Tell me about your project</label>
        {error("message")}
      </div>

      <button type="submit" className="btn btn--big">
        Copy message
      </button>

      <div aria-live="polite" className="cform__next">
        {status === "idle" && <p>This copies your message so you can paste it to me on LinkedIn.</p>}
        {status === "manual" && (
          <>
            <p>Your browser blocked copying. Select the text below and copy it.</p>
            <textarea readOnly rows={4} value={text} aria-label="Your message" onFocus={(e) => e.target.select()} />
          </>
        )}
        {status === "copied" && <p>Message copied. Paste it into a LinkedIn message.</p>}
        {status !== "idle" && (
          <a href={profile} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            Open LinkedIn
          </a>
        )}
      </div>
    </form>
  );
}
