"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@")) {
      setError("Merci de saisir une adresse e-mail valide pour recevoir l'alerte.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-bordure bg-craie p-6">
        <p className="font-display text-xl font-semibold text-foret">
          Inscription enregistrée (aperçu local)
        </p>
        <p className="mt-2 text-sm leading-relaxed text-encre-douce">
          Merci ! L&apos;adresse <span className="font-medium text-encre">{email}</span> est bien prise en compte dans cette démonstration. La connexion e-mail définitive sera activée avant l&apos;ouverture du premier drop.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-bordure bg-craie p-6"
    >
      <label htmlFor="waitlist-email" className="block text-sm font-medium text-encre">
        Votre adresse e-mail
      </label>
      <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="prenom@exemple.fr"
          className="min-h-12 flex-1 rounded-full border border-bordure bg-craie px-4 text-base text-encre placeholder:text-encre-douce/60 focus:border-foret focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-foret px-6 text-sm font-medium text-craie transition-colors hover:bg-foret-hover"
        >
          Me prévenir du drop
        </button>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-miel">
          {error}
        </p>
      ) : (
        <p className="mt-2.5 text-xs text-encre-douce">
          Un seul e-mail à l&apos;ouverture du premier lot. Aucun spam.
        </p>
      )}
    </form>
  );
}
