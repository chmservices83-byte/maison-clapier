import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RabbitTrio } from "@/components/rabbit-trio";

export const metadata: Metadata = {
  title: "Notre histoire",
  description:
    "Margaux vit à Toulon (Var) avec Ashura, Athéna et Freya. Maison Clapier naît de ce quotidien et d'une charte simple : bois non traité, matières naturelles, zéro gadget inutile.",
};

export default function StoryPage() {
  return (
    <article>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm font-medium text-miel">Toulon, Var — Par Margaux</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-[-0.025em] text-encre sm:text-5xl">
            Trois lapins béliers, une maison, une exigence.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-encre-douce sm:text-lg">
            Margaux n&apos;a pas ouvert une boutique d&apos;accessoires au hasard. Elle a d&apos;abord appris à vivre au rythme d&apos;Ashura, d&apos;Athéna et de Freya : le foin à volonté, les cachettes rassurantes, les tapis de fouille et le calme d&apos;un salon partagé.
          </p>
          <p className="mt-4 text-xs text-encre-douce">
            Portrait de Margaux : [À FOURNIR]
          </p>
        </div>
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-bordure bg-sauge-pale">
          <Image
            src="/images/rabbits/trio-ensemble.jpg"
            alt="Freya, Athéna et Ashura réunis côte à côte dans le salon de Margaux"
            fill
            preload
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-sauge-pale/55">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-bordure bg-craie">
            <Image
              src="/images/rabbits/ashura-accoudoir.jpg"
              alt="Ashura détendu de tout son long sur l'accoudoir du canapé"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              Le quotidien à trois
            </h2>
            <p className="mt-4 text-base leading-relaxed text-encre-douce">
              Un lapin demande déjà de la patience et de l&apos;observation. Trois lapins changent complètement la maison : il faut de quoi fouiller pour Ashura, un espace respecté pour Athéna et des refuges rassurants pour Freya.
            </p>
            <p className="mt-4 text-base leading-relaxed text-encre-douce">
              Maison Clapier existe pour aider chaque famille à élever des lapins gentils, aimables et surtout très heureux, grâce à des accessoires simples, sûrs et vraiment utiles.
            </p>
          </div>
        </div>
      </section>

      <RabbitTrio />

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
          Notre charte sécurité
        </h2>
        <ul className="mt-6 space-y-4 text-base leading-relaxed text-encre-douce sm:text-lg">
          <li>Bois non traité, sans vernis ni colle toxique.</li>
          <li>Fibres naturelles ou textiles adaptés aux dents et aux pattes sensibles.</li>
          <li>Aucun gadget superflu : chaque pièce répond à un besoin réel (fouiller, ronger, se cacher, manger proprement).</li>
          <li>Le foin à volonté et l&apos;eau fraîche restent la base ; un accessoire complète le bien-être, il ne le remplace jamais.</li>
        </ul>
        <blockquote className="mt-8 border-l-2 border-foret pl-5 font-display text-2xl font-medium leading-snug text-encre">
          « Je ne retiens que ce qui a passé le test d&apos;Ashura, d&apos;Athéna et de Freya. » — Margaux — Maison Clapier
        </blockquote>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#catalogue"
            className="inline-flex min-h-12 items-center rounded-full bg-foret px-6 text-sm font-medium text-craie hover:bg-foret-hover"
          >
            Découvrir la sélection
          </Link>
          <Link
            href="/marque"
            className="inline-flex min-h-12 items-center rounded-full border border-foret px-6 text-sm font-medium text-foret hover:bg-sauge-pale"
          >
            Consulter le brandbook
          </Link>
        </div>
      </section>
    </article>
  );
}
