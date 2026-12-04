import { details, schedule, wedding } from "../data";
import Section from "./Section";

export default function Venue() {
  return (
    <Section
      id="local"
      eyebrow="Local & Programação"
      title="Onde e quando"
      subtitle={`${wedding.dateLabel} · ${wedding.venueName}, ${wedding.city}`}
    >
      <div className="venue">
        <div className="card">
          <h3 className="card__title">Programação</h3>
          <ul className="schedule">
            {schedule.map((s) => (
              <li key={s.time}>
                <span>{s.time}</span>
                <em>{s.label}</em>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 className="card__title">Local</h3>
          <p className="card__big">{wedding.venueName}</p>
          <p className="card__muted">{wedding.city}</p>
          <a href={wedding.mapsUrl} target="_blank" rel="noreferrer" className="btn btn--outline">
            Abrir no mapa
          </a>
        </div>

        <div className="card">
          <h3 className="card__title">Igreja</h3>
          <p className="card__big">{wedding.churchName}</p>
          <p className="card__muted">{wedding.churchAddress}</p>
          <a href={wedding.churchMapsUrl} target="_blank" rel="noreferrer" className="btn btn--outline">
            Abrir no mapa
          </a>
        </div>
      </div>

      <div className="details">
        {details.map((d) => (
          <div key={d.title} className="details__item">
            <h4>{d.title}</h4>
            <p>{d.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
