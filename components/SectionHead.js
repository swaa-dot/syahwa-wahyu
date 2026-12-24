import { SplitChars } from "./Split";

export default function SectionHead({ index, title, note }) {
  return (
    <header className="shead" data-reveal>
      <span className="shead__index">Chapter {index}</span>
      <h2 className="shead__title">
        <SplitChars text={title} step={0.025} />
      </h2>
      <span className="shead__note brush">{note}</span>
    </header>
  );
}
