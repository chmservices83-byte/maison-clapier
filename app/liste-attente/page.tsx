import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Liste d'attente Drop",
  description:
    "Rejoindre la liste d'attente du drop fondateur Maison Clapier et recevoir l'avantage de −15 %.",
};

export default function WaitlistPage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:px-8">
      <div>
        <h1 className="font-display text-5xl leading-tight">Drop fondateur</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-encre-soft">
          La première série part en édition limitée. Inscrivez-vous pour être prévenu et recevoir −15 % fondateur à l&apos;ouverture.
        </p>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-encre-soft">
          Cette liste fonctionne sans serveur : votre inscription est gardée sur cet appareil, le temps de l&apos;aperçu interne.
        </p>
      </div>
      <WaitlistForm />
    </section>
  );
}
