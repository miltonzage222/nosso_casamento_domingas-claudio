import { useEffect, useState } from "react";
import { gallery, wedding } from "../data";
import Section from "./Section";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const goToSlide = (index: number) => {
    setSlideIndex((index + gallery.length) % gallery.length);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % gallery.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % gallery.length));
      if (e.key === "ArrowLeft") setActive((i) => (i === null ? i : (i - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const item = active !== null ? gallery[active] : null;
  const bg = (g: (typeof gallery)[number]) =>
    g.src ? { backgroundImage: `url(${g.src})` } : { background: g.tone };

  return (
    <Section id="galeria" eyebrow="Galeria" title="Momentos" subtitle={wedding.palette} tone="beige">
      <div className="gallery">
        <button
          className="carousel__control carousel__control--prev"
          onClick={() => goToSlide(slideIndex - 1)}
          aria-label="Foto anterior"
        >
          ‹
        </button>
        <div className="carousel__viewport">
          <div className="carousel__track" style={{ transform: `translateX(-${slideIndex * 100}%)` }}>
            {gallery.map((g, i) => (
              <figure key={g.label} className="gallery__item">
                <button className="gallery__frame" onClick={() => setActive(i)} aria-label={`Ampliar ${g.label}`}>
                  <div className="gallery__img" style={bg(g)} />
                </button>
                <figcaption>{g.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <button
          className="carousel__control carousel__control--next"
          onClick={() => goToSlide(slideIndex + 1)}
          aria-label="Próxima foto"
        >
          ›
        </button>
        <div className="carousel__dots">
          {gallery.map((g, index) => (
            <button
              key={g.label}
              className={index === slideIndex ? "is-active" : ""}
              onClick={() => goToSlide(index)}
              aria-label={`Mostrar ${g.label}`}
            />
          ))}
        </div>
      </div>
      {item && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="lightbox__img" style={bg(item)} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox__cap">{item.label}</p>
          <button className="lightbox__close" aria-label="Fechar" onClick={() => setActive(null)}>
            ×
          </button>
        </div>
      )}
    </Section>
  );
}
