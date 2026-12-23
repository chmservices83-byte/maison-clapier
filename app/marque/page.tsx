import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export const metadata: Metadata = {
  title: "Identité de marque",
  description:
    "Brandbook Maison Clapier : logo sur-mesure, palette organique, typographies, ton de voix et casting officiel d'Ashura, Athéna et Freya.",
};

const PALETTE = [
  {
    name: "Craie",
    token: "--craie",
    hex: "#FAFAF7",
    role: "Fond principal lumineux, évoque le salon clair et le tapis tissé.",
    contrast: "Texte Encre : 15,8:1 (AAA)",
    textClass: "text-encre",
    border: true,
  },
  {
    name: "Sauge pâle",
    token: "--sauge-pale",
    hex: "#E8F0EA",
    role: "Surfaces éditoriales, fonds de sections et respirations végétales.",
    contrast: "Texte Encre : 13,9:1 (AAA)",
    textClass: "text-encre",
    border: true,
  },
  {
    name: "Vert forêt",
    token: "--foret",
    hex: "#1C3A2C",
    role: "Couleur signature, boutons principaux, emblème et pied de page.",
    contrast: "Sur Craie : 12,5:1 (AAA)",
    textClass: "text-craie",
    border: false,
  },
  {
    name: "Miel végétal",
    token: "--miel",
    hex: "#9E5E24",
    role: "Micro-accent chaleureux (robe de Freya, bois brut) réservé aux repères clés.",
    contrast: "Sur Craie : 4,85:1 (AA)",
    textClass: "text-craie",
    border: false,
  },
  {
    name: "Encre végétale",
    token: "--encre",
    hex: "#16201B",
    role: "Titres et texte principal, jamais de noir pur artificiel.",
    contrast: "Sur Craie : 15,8:1 (AAA)",
    textClass: "text-craie",
    border: false,
  },
  {
    name: "Encre douce",
    token: "--encre-douce",
    hex: "#44534B",
    role: "Paragraphes secondaires, légendes et métadonnées lisibles.",
    contrast: "Sur Craie : 7,6:1 (AAA)",
    textClass: "text-craie",
    border: false,
  },
];

const CASTING = [
  {
    name: "Ashura",
    subtitle: "Mâle bélier marron foncé",
    photo: "/images/rabbits/ashura-debout.jpg",
    alt: "Ashura debout sur ses pattes arrière",
    traits: "Très curieux, suit les humains partout dans la maison, très câlin.",
    role: "Visage de la curiosité, des jeux d'éveil et des tapis de fouille.",
  },
  {
    name: "Athéna",
    subtitle: "Femelle bélier noir et blanc — déesse grecque",
    photo: "/images/rabbits/athena.jpg",
    alt: "Athéna dans son bac de foin",
    traits: "Plus indépendante, caractère bien trempé, râleuse et têtue.",
    role: "Garante de l'exigence : si un accessoire gêne son confort, il est écarté.",
  },
  {
    name: "Freya",
    subtitle: "Femelle bélier marron clair — déesse nordique",
    photo: "/images/rabbits/freya.jpg",
    alt: "Freya allongée au sol, oreille curieuse relevée",
    traits: "Plus indépendante, très curieuse mais très craintive, très douce.",
    role: "Boussole du calme : guide le choix des cachettes et matières rassurantes.",
  },
];

export default function BrandbookPage() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
      {/* Intro */}
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-miel">Brandbook visuel — Version 4</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.025em] text-encre sm:text-5xl">
          Identité de marque Maison Clapier
        </h1>
        <p className="mt-4 text-base leading-relaxed text-encre-douce sm:text-lg">
          Une direction fraîche, lumineuse et organique construite autour de Margaux (Toulon, Var) et de ses trois lapins béliers. Pensée pour rester sincère, lisible sur mobile et immédiatement reconnaissable sur TikTok, Instagram et boutique en ligne.
        </p>
      </header>

      {/* 1. Logo */}
      <section className="mt-14 border-t border-bordure pt-12" aria-labelledby="brand-logo-title">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="brand-logo-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
              Logo sur-mesure et emblème
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-encre-douce sm:text-base">
              Deux oreilles de lapin bélier tombantes tracent une arche douce en forme d&apos;abri, ponctuée d&apos;un repère miel végétal. Géométrique, chaleureux et lisible dès 24 px en favicon ou photo de profil.
            </p>
          </div>
          <a
            href="/logo-maison-clapier.svg"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-foret px-5 text-sm font-medium text-foret hover:bg-sauge-pale"
          >
            Ouvrir le SVG vectoriel
          </a>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="flex min-h-44 flex-col justify-between rounded-2xl border border-bordure bg-craie p-6">
            <span className="text-xs font-medium text-encre-douce">Fond Craie (#FAFAF7)</span>
            <div className="py-4">
              <BrandLogo variant="dark" size="lg" />
            </div>
          </div>

          <div className="flex min-h-44 flex-col justify-between rounded-2xl bg-foret p-6">
            <span className="text-xs font-medium text-craie/75">Fond Vert forêt (#1C3A2C)</span>
            <div className="py-4">
              <BrandLogo variant="light" size="lg" />
            </div>
          </div>

          <div className="flex min-h-44 flex-col justify-between rounded-2xl border border-bordure bg-sauge-pale p-6">
            <span className="text-xs font-medium text-encre-douce">Emblème seul / Favicon</span>
            <div className="flex items-center gap-4 py-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-foret">
                <BrandLogo variant="light" showWordmark={false} size="md" />
              </div>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-bordure bg-craie">
                <BrandLogo variant="dark" showWordmark={false} size="md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Palette */}
      <section className="mt-16 border-t border-bordure pt-12" aria-labelledby="brand-palette-title">
        <h2 id="brand-palette-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
          Nuancier officiel (6 tokens)
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-encre-douce sm:text-base">
          Aucun beige générique ni terracotta : des teintes tirées de la lumière du salon, du persil frais et de la robe naturelle des trois lapins, toutes vérifiées WCAG AA/AAA.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PALETTE.map((swatch) => (
            <div
              key={swatch.token}
              className="flex flex-col overflow-hidden rounded-2xl border border-bordure bg-craie"
            >
              <div
                className={`flex h-28 items-end justify-between p-4 ${swatch.textClass}`}
                style={{ backgroundColor: swatch.hex }}
              >
                <span className="font-display text-lg font-semibold">{swatch.name}</span>
                <span className="text-sm font-medium">{swatch.hex}</span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 text-sm">
                <p className="leading-relaxed text-encre-douce">{swatch.role}</p>
                <p className="mt-3 text-xs font-medium text-foret">{swatch.contrast}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Typographie */}
      <section className="mt-16 border-t border-bordure pt-12" aria-labelledby="brand-typo-title">
        <h2 id="brand-typo-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
          Système typographique
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-bordure bg-sauge-pale/55 p-6">
            <p className="text-sm font-medium text-miel">Titres &amp; identité — Bricolage Grotesque</p>
            <p className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.025em] text-encre">
              Des lapins gentils, aimables et très heureux.
            </p>
            <p className="mt-4 font-display text-2xl font-semibold text-encre">
              Ashura, Athéna et Freya — le jury du salon
            </p>
            <p className="mt-4 text-sm text-encre-douce">
              Graisses 500, 600, 700. Chaleureuse et expressive sans jamais tomber dans la serif figée.
            </p>
          </div>

          <div className="rounded-2xl border border-bordure bg-craie p-6">
            <p className="text-sm font-medium text-miel">Corps &amp; interface — Instrument Sans</p>
            <p className="mt-4 text-base leading-relaxed text-encre">
              Corps de texte à 16 px minimum, interlignage 1,6, longueur de ligne maîtrisée pour une lecture reposante sur smartphone comme sur ordinateur.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-encre-douce">
              Microcopie d&apos;interface directe, voix active, sans majuscules espacées inutiles ni ponctuation décorative.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <span className="inline-flex min-h-11 items-center rounded-full bg-foret px-5 text-sm font-medium text-craie">
                Bouton principal
              </span>
              <span className="inline-flex min-h-11 items-center rounded-full border border-foret px-5 text-sm font-medium text-foret">
                Action secondaire
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ton de voix */}
      <section className="mt-16 border-t border-bordure pt-12" aria-labelledby="brand-tone-title">
        <h2 id="brand-tone-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
          Ton de voix : féminin, vrai, incarné par Margaux
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-bordure bg-sauge-pale/55 p-6">
            <h3 className="font-display text-xl font-semibold text-foret">Ce que Maison Clapier cultive</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-encre">
              <li>Une parole douce et concrète, ancrée dans les vrais gestes du quotidien avec trois lapins.</li>
              <li>La bienveillance envers les propriétaires débutants comme passionnés.</li>
              <li>La transparence totale sur les matières (bois non traité, fibres naturelles) et l&apos;avancement des lots.</li>
              <li>De vraies photos et vidéos tournées au salon, sans filtre excessif.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-bordure bg-craie p-6">
            <h3 className="font-display text-xl font-semibold text-encre">Ce que nous écartons</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-encre-douce">
              <li>Les faux avis clients, fausses notes étoiles ou statistiques inventées.</li>
              <li>Le ton commercial agressif, les comptes à rebours artificiels ou les emojis en série.</li>
              <li>Les photos stock génériques sans rapport avec la vraie vie des lapins béliers.</li>
              <li>Les gadgets en plastique coloré qui ne répondent à aucun besoin naturel.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Casting officiel */}
      <section className="mt-16 border-t border-bordure pt-12" aria-labelledby="brand-casting-title">
        <h2 id="brand-casting-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
          Casting officiel de la tribu
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CASTING.map((rabbit) => (
            <div key={rabbit.name} className="flex flex-col overflow-hidden rounded-2xl border border-bordure bg-craie">
              <div className="relative aspect-[3/4] bg-sauge-pale">
                <Image
                  src={rabbit.photo}
                  alt={rabbit.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-medium text-miel">{rabbit.subtitle}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-encre">{rabbit.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-encre-douce">{rabbit.traits}</p>
                <p className="mt-3 border-t border-bordure pt-3 text-xs font-medium text-foret">{rabbit.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Éléments à fournir */}
      <section className="mt-16 rounded-2xl border border-bordure bg-sauge-pale/60 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-encre sm:text-2xl">
          Éléments encore attendus avant ouverture publique [À FOURNIR]
        </h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-encre-douce">
          <li>Portrait naturel de Margaux avec les lapins pour la page Notre histoire.</li>
          <li>Identifiants officiels TikTok et Instagram (@) dès leur ouverture.</li>
          <li>Photographies définitives des produits échantillonnés auprès des fournisseurs retenus.</li>
        </ul>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full bg-foret px-6 text-sm font-medium text-craie hover:bg-foret-hover"
          >
            Revenir à la vitrine
          </Link>
        </div>
      </section>
    </article>
  );
}
