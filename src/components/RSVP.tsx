import { FormEvent, useState } from "react";
import { wedding } from "../data";
import Section from "./Section";

type Form = {
  name: string;
  guests: string;
  attending: "sim" | "nao";
  message: string;
};

export default function RSVP() {
  const [form, setForm] = useState<Form>({
    name: "",
    guests: "1",
    attending: "sim",
    message: "",
  });

  const set = <K extends keyof Form>(k: K, v: Form[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text =
      form.attending === "sim"
        ? `Olá! Aqui é ${form.name}. Confirmo minha presença no casamento (${form.guests} pessoa(s)).`
        : `Olá! Aqui é ${form.name}. Eu Infelizmente não poderei comparecer ao casamento.`;
    const msg = form.message ? `${text}\n\n${form.message}` : text;
    window.open(
      `https://wa.me/${wedding.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener",
    );
  };

  return (
    <Section
      id="rsvp"
      eyebrow={`Dia ${wedding.dateShort}`}
      title="Confirme sua presença"
      subtitle="Vamos encher a galeria com as fotos do grande dia. Antes disso, confirme a sua presença para estar nelas."
    >
      <form className="form" onSubmit={onSubmit}>
        <label>
          Nome completo
          <input
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
          />
        </label>

        <fieldset>
          <legend>Você vai?</legend>
          <label className="radio">
            <input
              type="radio"
              checked={form.attending === "sim"}
              onChange={() => set("attending", "sim")}
            />
            Sim, com alegria
          </label>
          <label className="radio">
            <input
              type="radio"
              checked={form.attending === "nao"}
              onChange={() => set("attending", "nao")}
            />
            Não poderei ir
          </label>
        </fieldset>

        {form.attending === "sim" && (
          <label>
            Quantas pessoas (contando com você)
            <select
              value={form.guests}
              onChange={(e) => set("guests", e.target.value)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        )}

        <label>
          Recado para os noivos (opcional)
          <textarea
            rows={3}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
          />
        </label>

        <button className="btn btn--solid" type="submit">
          Enviar pelo WhatsApp
        </button>
      </form>
    </Section>
  );
}
