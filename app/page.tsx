import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { AmbientVideo } from "@/components/ambient-video";
import { Catalog } from "@/components/catalog";
import { LivingRoomGallery } from "@/components/living-room-gallery";
import { ManagerNote } from "@/components/manager-note";
import { ManagerPanel } from "@/components/manager-panel";
import { RabbitTrio } from "@/components/rabbit-trio";
import { WaitlistForm } from "@/components/waitlist-form";
import {
  formatPrice,
  getCoffretsInOrder,
  getProduct,
  savings,
} from "@/lib/products";

export default function HomePage() {
  const coffrets = getCoffretsInOrder();
  const [featuredCoffret, ...secondaryCoffrets] = coffrets;
  const fountain = getProduct("fontaine-eau-sans-fil-inox");

  return (
    <>
      {/* HERO — Real trio video + editorial product & rabbits universe above the fold */}
      <section className="bg-craie">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-8 md:grid-cols-[0.94fr_1.06fr] md:items-center md:gap-12 md:px-8 md:py-16">
          <div className="order-2 md:order-1">
            <p className="text-sm font-medium text-miel">
              Par Margaux — Toulon, Var
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-encre sm:text-5xl lg:text-[3.35rem]">
              Des accessoires naturels pensés avec nos trois lapins béliers.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-encre-douce sm:text-lg">
              Maison Clapier réunit le quotidien d&apos;Ashura, Athéna et Freya et des objets utiles pour la vie en liberté : bois massif non traité, jonc de mer tressé, tapis de fouille et hydratation sans fil en inox 304.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#catalogue"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-foret px-6 text-sm font-medium text-craie transition-colors hover:bg-foret-hover"
              >
                Explorer la sélection
              </Link>
              <Link
                href="/#tribu"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-foret px-6 text-sm font-medium text-foret transition-colors hover:bg-sauge-pale"
              >
                Voir le choix du trio
              </Link>
            </div>

            {fountain ? (
              <Link
                href={`/produits/${fountain.handle}`}
                className="mt-7 flex items-center gap-3.5 rounded-2xl border border-bordure bg-sauge-pale/60 p-3 transition-colors hover:border-foret/50"
              >
                <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-xl bg-craie">
                  <Image
                    src={fountain.image}
                    alt={fountain.imageAlt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-miel">
                    Nouveauté phare — zéro câble à ronger
                  </p>
                  <p className="font-display text-base font-semibold text-encre">
                    {fountain.title}
                  </p>
                  <p className="text-xs text-encre-douce">
                    Inox 304 alimentaire, batterie 4000 mAh — {formatPrice(fountain.price)}
                  </p>
                </div>
              </Link>
            ) : null}

            <ul className="mt-7 grid gap-2 border-t border-bordure pt-5 text-sm text-encre-douce sm:grid-cols-3">
              <li>Testé par Ashura, Athéna et Freya</li>
              <li>Bois brut, fibres naturelles, inox 304</li>
              <li>Pensé pour la vie en liberté</li>
            </ul>
          </div>

          <div className="order-1 flex flex-col gap-4 md:order-2">
            <AmbientVideo
              src="/videos/rabbits/trio-tapis-fouille.mp4"
              poster="/videos/rabbits/trio-tapis-fouille-poster.jpg"
              ariaLabel="Vidéo en boucle d'Ashura, Athéna et Freya réunis autour de leur tapis de fouille"
              autoPlay
              aspectClass="aspect-video"
              className="rounded-3xl border border-bordure"
              caption="Ashura, Athéna et Freya sur leur tapis de fouille"
            />
            <div className="grid grid-cols-2 items-start gap-3.5">
              <div className="flex flex-col gap-2.5 rounded-2xl border border-bordure bg-sauge-pale/65 p-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-craie">
                  <Image
                    src="/images/rabbits/trio-ensemble.jpg"
                    alt="Les trois lapins béliers de Margaux ensemble : Freya marron clair, Athéna noir et blanc, Ashura marron foncé"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 768px) 46vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-0.5">
                  <p className="font-display text-sm font-semibold text-encre sm:text-base">
                    Le vrai trio au salon
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-encre-douce">
                    Freya, Athéna et Ashura — photo authentique.
                  </p>
                </div>
              </div>

              <Link
                href="/produits/coffret-athena-la-fine-bouche"
                className="group flex flex-col gap-2.5 rounded-2xl border border-bordure bg-craie p-3 transition-colors hover:border-foret/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sauge-pale/50">
                  <Image
                    src="/images/products/coffret-athena-la-fine-bouche.jpg"
                    alt="Coffret Athéna la fine bouche en bois naturel brut à compartiments"
                    fill
                    sizes="(max-width: 768px) 46vw, 24vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-0.5">
                  <p className="font-display text-sm font-semibold text-encre group-hover:text-foret sm:text-base">
                    L&apos;univers produits
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-encre-douce">
                    Cabanes, fouille et fontaine sans fil — dès 11,90 €.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ManagerPanel />

      {/* LE CHOIX DU TRIO — Authentic rabbits paired directly with their signature products */}
      <RabbitTrio />

      {/* CATALOGUE COMPLET — Asymmetric spotlight + need-based filters */}
      <Catalog />

      {/* COFFRETS SIGNATURE — Asymmetric editorial showcase */}
      <section id="coffrets" className="border-t border-bordure bg-sauge-pale/50">
        <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-miel">
              Compositions complètes pour la vie en liberté
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl md:text-5xl">
              Les coffrets signature
            </h2>
            <p className="mt-4 text-base leading-relaxed text-encre-douce">
              Trois ensembles cohérents pour aménager un coin de vie apaisant dès le premier jour, avec une économie directe par rapport aux pièces séparées.
            </p>
          </div>

          {featuredCoffret ? (
            <article className="mt-12 grid gap-8 rounded-3xl border border-bordure bg-craie p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:p-8">
              <Link
                href={`/produits/${featuredCoffret.handle}`}
                className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-bordure bg-sauge-pale/40"
              >
                <Image
                  src={featuredCoffret.image}
                  alt={featuredCoffret.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 54vw"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-col">
                <p className="text-sm font-medium text-miel">
                  Édition de lancement numérotée
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-encre">
                  <Link
                    href={`/produits/${featuredCoffret.handle}`}
                    className="hover:text-foret"
                  >
                    {featuredCoffret.title}
                  </Link>
                </h3>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-display text-2xl font-semibold text-encre">
                    {formatPrice(featuredCoffret.price)}
                  </span>
                  {savings(featuredCoffret) > 0 ? (
                    <span className="text-sm text-encre-douce line-through">
                      {formatPrice(featuredCoffret.compareAt)}
                    </span>
                  ) : null}
                  {savings(featuredCoffret) > 0 ? (
                    <span className="text-xs font-medium text-miel">
                      Économie de {formatPrice(savings(featuredCoffret))}
                    </span>
                  ) : null}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-encre-douce">
                  {featuredCoffret.bundleNote ?? featuredCoffret.lead}
                </p>
                {featuredCoffret.contents ? (
                  <ul className="mt-4 space-y-1.5 border-t border-bordure pt-4 text-sm text-encre">
                    {featuredCoffret.contents.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                ) : null}
                <ManagerNote product={featuredCoffret} />
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <AddToCartButton handle={featuredCoffret.handle} />
                  <Link
                    href={`/produits/${featuredCoffret.handle}`}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-foret underline underline-offset-4 hover:text-foret-hover"
                  >
                    Voir le contenu détaillé
                  </Link>
                </div>
              </div>
            </article>
          ) : null}

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {secondaryCoffrets.map((product) => (
              <article
                key={product.handle}
                className="flex h-full flex-col rounded-3xl border border-bordure bg-craie p-5 sm:p-6"
              >
                <Link
                  href={`/produits/${product.handle}`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-bordure bg-sauge-pale/40"
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 48vw"
                    className="object-cover"
                  />
                </Link>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold text-encre">
                    <Link
                      href={`/produits/${product.handle}`}
                      className="hover:text-foret"
                    >
                      {product.title}
                    </Link>
                  </h3>
                  <p className="whitespace-nowrap text-base font-semibold text-encre">
                    {formatPrice(product.price)}
                  </p>
                </div>
                {savings(product) > 0 ? (
                  <p className="mt-1 text-xs font-medium text-miel">
                    Économie de {formatPrice(savings(product))} par rapport aux pièces séparées
                  </p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-encre-douce">
                  {product.lead}
                </p>
                <div className="mt-auto pt-5">
                  <ManagerNote product={product} />
                  <div className="mt-4 flex items-center gap-3">
                    <AddToCartButton handle={product.handle} />
                    <Link
                      href={`/produits/${product.handle}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-foret underline underline-offset-4 hover:text-foret-hover"
                    >
                      Détails
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DANS LE SALON DE MARGAUX — Authentic vertical creator video gallery */}
      <LivingRoomGallery />

      {/* LISTE D'ATTENTE */}
      <section className="border-t border-bordure bg-sauge-pale/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center md:px-8">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              Être prévenu avant le premier drop
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-encre-douce">
              Nos premiers lots sont préparés en quantités choisies pendant la validation de nos fournisseurs. Laissez votre e-mail pour recevoir la date d&apos;ouverture en avant-première.
            </p>
          </div>
          <WaitlistForm />
        </div>
      </section>
    </>
  );
}
