import { wedding } from "../data";
import { useCountdown } from "../hooks";
import Ornament from "./Ornament";
import { useEffect, useState } from "react";

const heroPhotos = [
  "/casal-1.jpeg",
  "/casal-2.jpeg",
  "/casal-3.jpeg",
  "/casal-4.jpeg",
];

export default function Hero() {
  const c = useCountdown(wedding.dateISO);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhotoIndex((current) => (current + 1) % heroPhotos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { v: c.days, l: "dias" },
    { v: c.hours, l: "horas" },
    { v: c.minutes, l: "min" },
    { v: c.seconds, l: "seg" },
  ];

  return (
    <section id="inicio" className="hero">
      <div className="hero__carousel" aria-hidden="true">
        {heroPhotos.map((photo, index) => (
          <div
            key={photo}
            className={`hero__carousel-slide ${index === photoIndex ? "is-active" : ""}`}
            style={{ backgroundImage: `url(${photo})` }}
          />
        ))}
      </div>
      <div className="hero__vine hero__vine--tl" aria-hidden="true">
        <Ornament />
      </div>
      <div className="hero__vine hero__vine--br" aria-hidden="true">
        <Ornament />
      </div>

      <div className="hero__content">
        <img
          className="hero__portrait"
          src="/casal-hero.png"
          alt={`${wedding.groom} e ${wedding.bride}`}
        />
        <p className="eyebrow">Vamos nos casar</p>
        <h1 className="script hero__title">
          {wedding.groom} &amp; {wedding.bride}
        </h1>
        <div className="divider" aria-hidden="true">
          <span />
        </div>
        <p className="hero__date">{wedding.dateLabel}</p>
        <p className="hero__place">
          {wedding.venueName} · {wedding.city}
        </p>

        {c.done ? (
          <p className="hero__done script">Obrigado por celebrar conosco</p>
        ) : (
          <div className="countdown" role="timer" aria-label="Contagem regressiva">
            {units.map((u) => (
              <div key={u.l} className="countdown__item">
                <strong>{String(u.v).padStart(2, "0")}</strong>
                <span>{u.l}</span>
              </div>
            ))}
          </div>
        )}

        <div className="hero__actions">
          <a href="#rsvp" className="btn btn--solid">
            Confirmar presença
          </a>
          <a href={wedding.mapsUrl} target="_blank" rel="noreferrer" className="link">
            Como chegar
          </a>
        </div>
      </div>
    </section>
  );
}
