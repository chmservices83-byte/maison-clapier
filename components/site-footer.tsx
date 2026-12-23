import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer className="bg-foret text-craie">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1.45fr_1fr_1fr] md:px-8">
        <div>
          <BrandLogo variant="light" size="md" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-craie/80">
            Marque créateur portée par Margaux à Toulon (Var) avec Ashura, Athéna et Freya. Des accessoires naturels pensés pour des lapins gentils, aimables et très heureux.
          </p>
          <p className="mt-4 text-xs text-craie/65">
            Réseaux sociaux TikTok &amp; Instagram : [À FOURNIR — handles officiels]
          </p>
        </div>

        <div className="text-sm">
          <p className="font-display text-base font-semibold text-craie">Explorer</p>
          <ul className="mt-3 flex flex-col gap-2 text-craie/80">
            <li>
              <Link href="/#tribu" className="inline-flex min-h-10 items-center hover:text-craie">
                La tribu
              </Link>
            </li>
            <li>
              <Link href="/#salon" className="inline-flex min-h-10 items-center hover:text-craie">
                Dans le salon de Margaux
              </Link>
            </li>
            <li>
              <Link href="/#catalogue" className="inline-flex min-h-10 items-center hover:text-craie">
                Présélection catalogue
              </Link>
            </li>
            <li>
              <Link href="/marque" className="inline-flex min-h-10 items-center hover:text-craie">
                Identité de marque
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-sm">
          <p className="font-display text-base font-semibold text-craie">La maison</p>
          <ul className="mt-3 flex flex-col gap-2 text-craie/80">
            <li>
              <Link href="/notre-histoire" className="inline-flex min-h-10 items-center hover:text-craie">
                Notre histoire
              </Link>
            </li>
            <li>
              <Link href="/liste-attente" className="inline-flex min-h-10 items-center hover:text-craie">
                Liste d&apos;attente premier drop
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-craie/65">
            Aperçu interne privé. Présélection produits en cours de validation fournisseurs — aucune commande débitée sur cette maquette.
          </p>
        </div>
      </div>

      <div className="border-t border-craie/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-craie/65 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>Maison Clapier — Toulon, Var</p>
          <p>Photographies et vidéos originales de Margaux</p>
        </div>
      </div>
    </footer>
  );
}
