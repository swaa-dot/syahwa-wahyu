// Memecah teks menjadi huruf (atau baris) agar bisa dianimasikan satu per satu.
// Huruf dikelompokkan per kata supaya baris tidak patah di tengah kata.
// Teks utuh tetap dibaca pembaca layar lewat span .sr-only.

export function SplitChars({ text, className = "", delay = 0, step = 0.035 }) {
  let n = 0;
  const words = text.split(" ");
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {words.map((word, wi) => (
        <span className="split__word" aria-hidden="true" key={wi}>
          {Array.from(word).map((ch, i) => (
            <span className="split__mask" key={i}>
              <span className="split__char" style={{ "--d": `${delay + n++ * step}s` }}>
                {ch}
              </span>
            </span>
          ))}
          {wi < words.length - 1 && (n++, " ")}
        </span>
      ))}
    </span>
  );
}

export function SplitLines({ lines, className = "", delay = 0, step = 0.08 }) {
  return (
    <span className={`split ${className}`}>
      {lines.map((line, i) => (
        <span className="split__mask split__mask--line" key={i}>
          <span className="split__char" style={{ "--d": `${delay + i * step}s` }}>
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
