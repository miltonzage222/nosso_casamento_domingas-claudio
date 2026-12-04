import type { ReactNode } from "react";
import { useReveal } from "../hooks";

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "beige";
  children: ReactNode;
};

export default function Section({ id, eyebrow, title, subtitle, tone = "light", children }: Props) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id={id} className={`section section--${tone}`}>
      <div ref={ref} className="reveal container">
        <header className="section__head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="script section__title">{title}</h2>
          <div className="divider" aria-hidden="true">
            <span />
          </div>
          {subtitle && <p className="section__sub">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
