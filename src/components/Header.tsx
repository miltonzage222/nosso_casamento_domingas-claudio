import { useEffect, useState } from "react";
import { wedding } from "../data";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#historia", label: "Nossa história" },
  { href: "#local", label: "Local & Programação" },
  { href: "#galeria", label: "Galeria" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="header__inner">
        <a href="#inicio" className="header__logo script" aria-label="Início">
          {wedding.monogram}
        </a>

        <button
          className={`header__burger ${open ? "is-open" : ""}`}
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <nav className={`header__nav ${open ? "is-open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#rsvp" className="btn btn--outline btn--sm" onClick={() => setOpen(false)}>
            Confirmar presença
          </a>
        </nav>
      </div>
    </header>
  );
}
