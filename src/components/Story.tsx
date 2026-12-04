import { story } from "../data";
import Section from "./Section";

export default function Story() {
  return (
    <Section
      id="historia"
      eyebrow="Nossa história"
      title="Entre nós, o amor"
      subtitle="Cada capítulo nos trouxe até aqui."
      tone="beige"
    >
      <ol className="timeline">
        {story.map((s) => (
          <li key={s.title} className="timeline__item">
            <span className="timeline__year">{s.year}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
