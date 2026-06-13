"use client";

import { useState } from "react";

export default function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <div className="newsletter">
      <h3>Fique por dentro das novidades da Builders</h3>
      {sent ? (
        <p className="newsletter-ok" role="status">
          Obrigado! Em breve você receberá nossas novidades.
        </p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Seu e-mail
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="Seu melhor e-mail"
            autoComplete="email"
          />
          <button type="submit" className="btn btn-primary">
            Enviar
          </button>
        </form>
      )}
      <p className="newsletter-note">
        Ao enviar, você concorda em receber informações sobre a escola e ficar
        por dentro das novidades.
      </p>
    </div>
  );
}
