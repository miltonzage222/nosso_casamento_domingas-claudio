import { wedding } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="script footer__logo">{wedding.monogram}</p>
      <p className="footer__date">{wedding.dateLabel}</p>
      <p className="footer__place">
        {wedding.venueName} · {wedding.city}
      </p>
      <div className="divider divider--gold" aria-hidden="true">
        <span />
      </div>
      <blockquote className="footer__verse">
        “{wedding.verse}”
        <cite>{wedding.verseRef}</cite>
      </blockquote>
      <div className="footer__actions">
        <a href="#rsvp" className="btn btn--outline btn--light">
          Confirmar presença
        </a>
        <a href={wedding.mapsUrl} target="_blank" rel="noreferrer" className="link link--light">
          Como chegar
        </a>
      </div>
      <nav className="footer__nav">
        <a href="#inicio">Início</a>
        <a href="#historia">Nossa história</a>
        <a href="#local">Local &amp; Programação</a>
        <a href="#galeria">Galeria</a>
      </nav>
      <p className="footer__made">Feito com amor</p>
    </footer>
  );
}
