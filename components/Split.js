// Splits text into letters so each one can slam in separately.
// Letters are grouped by word so lines never break mid-word, and screen
// readers get the whole text from the .sr-only span.
export function SplitChars({ text, className = "", delay = 0, step = 0.035 }) {
  let n = 0;
  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((word, wi, all) => (
        <span className="split__word" aria-hidden="true" key={wi}>
          {Array.from(word).map((ch, i) => (
            <span className="split__char" key={i} style={{ "--d": `${(delay + n++ * step).toFixed(3)}s` }}>
              {ch}
            </span>
          ))}
          {wi < all.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
