import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { AmbientVideo } from "@/components/ambient-video";
import { formatPrice, getProduct, type Product } from "@/lib/products";

function RabbitProductPick({ product }: { product: Product }) {
  const cover = product.image;
  const coverAlt = product.imageAlt;

  return (
    <div className="group flex flex-col gap-3 rounded-2xl border border-bordure bg-craie p-3.5 transition-colors hover:border-foret/40 sm:flex-row sm:items-center">
      <Link
        href={`/produits/${product.handle}`}
        className={`relative block w-full shrink-0 overflow-hidden rounded-xl bg-sauge-pale/60 sm:w-36 ${product.imageRatio === "landscape" ? "aspect-[4/3]" : "aspect-square"}`}
      >
        <Image
          src={cover}
          alt={coverAlt}
          fill
          sizes="(max-width: 640px) 100vw, 144px"
          className="object-cover"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="font-display text-lg font-semibold leading-snug text-encre">
            <Link href={`/produits/${product.handle}`} className="hover:text-foret">
              {product.title}
            </Link>
          </h4>
          <span className="whitespace-nowrap text-sm font-semibold text-foret">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="mt-1 text-xs font-medium text-miel">{product.material}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-encre-douce">
          {product.rabbitNote}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <AddToCartButton handle={product.handle} className="px-4 text-xs" />
          <Link
            href={`/produits/${product.handle}`}
            className="inline-flex min-h-11 items-center text-sm font-medium text-foret underline underline-offset-4 hover:text-foret-hover"
          >
            Voir la fiche
          </Link>
        </div>
      </div>
    </div>
  );
}

export function RabbitTrio() {
  const ashuraPicks = [
    getProduct("tapis-de-fouille-potager"),
    getProduct("tunnel-pliable-3-voies"),
  ].filter((p): p is Product => Boolean(p));

  const athenaPicks = [
    getProduct("chateau-bois-etages"),
    getProduct("fontaine-eau-sans-fil-inox"),
  ].filter((p): p is Product => Boolean(p));

  const freyaPicks = [
    getProduct("cabane-jonc-de-mer"),
    getProduct("balles-herbe-a-rouler-8"),
  ].filter((p): p is Product => Boolean(p));

  return (
    <section id="tribu" className="border-y border-bordure bg-sauge-pale/60">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-miel">
              Le choix du trio — pensé avec Ashura, Athéna et Freya
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl md:text-5xl">
              Chaque lapin a son caractère, chaque objet répond à son besoin
            </h2>
            <p className="mt-4 text-base leading-relaxed text-encre-douce sm:text-lg">
              Nos trois lapins béliers vivent en liberté dans le salon de Margaux à Toulon. À gauche leurs vraies photos et vidéos du quotidien, à droite les pièces qu&apos;ils inspirent directement.
            </p>
          </div>
          <Link
            href="/#catalogue"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-foret px-5 text-sm font-medium text-foret transition-colors hover:bg-craie"
          >
            Voir les 12 références
          </Link>
        </div>

        {/* 1. ASHURA — Wide asymmetric feature spread + his 2 favorite products */}
        <article className="mt-14 grid gap-8 border-t border-bordure pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-craie">
              <Image
                src="/images/rabbits/ashura-debout.jpg"
                alt="Ashura, lapin bélier marron foncé, dressé debout sur ses pattes arrière dans le salon"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 32vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-craie">
                <Image
                  src="/images/rabbits/ashura-accoudoir.jpg"
                  alt="Ashura allongé de tout son long sur l'accoudoir gris du canapé"
                  fill
                  sizes="(max-width: 640px) 100vw, 24vw"
                  className="object-cover"
                />
              </div>
              <AmbientVideo
                src="/videos/rabbits/ashura-persil.mp4"
                poster="/videos/rabbits/ashura-persil-poster.jpg"
                ariaLabel="Vidéo d'Ashura en train de croquer du persil frais sur le tapis"
                autoPlay
                aspectClass="aspect-[3/4]"
                objectClass="object-[50%_20%]"
                className="rounded-2xl"
                caption="Ashura et son persil"
              />
            </div>
          </div>

          <div className="flex flex-col lg:pl-4">
            <p className="text-sm font-medium text-miel">
              Mâle bélier brun foncé — très curieux et affectueux
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              Ashura, l&apos;explorateur du tapis
            </h3>
            <p className="mt-3 text-base leading-relaxed text-encre-douce">
              Le plus curieux du trio. Ashura suit les humains partout, se dresse dès qu&apos;un sachet de persil ou d&apos;herbes bruisse, et passe ses matinées à fouiller. Il valide tout ce qui stimule l&apos;éveil et le mouvement.
            </p>

            <div className="mt-6 space-y-3.5">
              <p className="text-sm font-semibold text-foret">
                Les deux fétiches d&apos;Ashura
              </p>
              {ashuraPicks.map((product) => (
                <RabbitProductPick key={product.handle} product={product} />
              ))}
            </div>
          </div>
        </article>

        {/* 2. ATHÉNA — Independent, strong-willed, wooden castle + cordless fountain */}
        <article className="mt-16 grid gap-8 border-t border-bordure pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="order-2 flex flex-col lg:order-1 lg:pr-4">
            <p className="text-sm font-medium text-miel">
              Femelle bélier noir et blanc — déesse grecque
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              Athéna, l&apos;exigeante du confort
            </h3>
            <p className="mt-3 text-base leading-relaxed text-encre-douce">
              Prénommée d&apos;après la déesse grecque, Athéna a un caractère affirmé : indépendante, franche et vite contrariée si un coin repas ou une cabane manque de tenue. Elle guide nos choix de bois massif stable et d&apos;hydratation propre sans fil.
            </p>

            <div className="mt-6 space-y-3.5">
              <p className="text-sm font-semibold text-foret">
                Les deux fétiches d&apos;Athéna
              </p>
              {athenaPicks.map((product) => (
                <RabbitProductPick key={product.handle} product={product} />
              ))}
            </div>
          </div>

          <div className="order-1 grid grid-cols-[1.08fr_0.92fr] gap-4 lg:order-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-craie">
              <Image
                src="/images/rabbits/athena.jpg"
                alt="Athéna, lapine bélier noir et blanc, installée dans son bac de foin"
                fill
                sizes="(max-width: 1024px) 55vw, 28vw"
                className="object-cover"
              />
            </div>
            <AmbientVideo
              src="/videos/rabbits/athena-portrait.mp4"
              poster="/videos/rabbits/athena-portrait-poster.jpg"
              ariaLabel="Vidéo d'Athéna, lapine bélier noir et blanc, au repos dans son coin du meuble du salon"
              autoPlay
              aspectClass="aspect-[3/4]"
              objectClass="object-[50%_30%]"
              className="rounded-2xl"
              caption="Athéna au repos"
            />
          </div>
        </article>

        {/* 3. FREYA — Gentle, timid, seagrass hideaway + grass chew balls */}
        <article className="mt-16 grid gap-8 border-t border-bordure pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div className="grid grid-cols-[0.92fr_1.08fr] gap-4">
            <AmbientVideo
              src="/videos/rabbits/freya-sieste.mp4"
              poster="/videos/rabbits/freya-sieste-poster.jpg"
              ariaLabel="Vidéo de Freya faisant une sieste paisible allongée sur son tapis"
              autoPlay
              aspectClass="aspect-[3/4]"
              className="rounded-2xl"
              caption="Sieste de Freya"
            />
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-craie">
              <Image
                src="/images/rabbits/freya.jpg"
                alt="Freya, lapine bélier marron clair, allongée au sol avec une oreille curieuse relevée"
                fill
                sizes="(max-width: 1024px) 55vw, 28vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col lg:pl-4">
            <p className="text-sm font-medium text-miel">
              Femelle bélier brun clair — déesse nordique
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              Freya, la douceur et les refuges calmes
            </h3>
            <p className="mt-3 text-base leading-relaxed text-encre-douce">
              Nommée en hommage à la déesse nordique, Freya observe longtemps avant d&apos;avancer. Timide mais très douce une fois rassurée, elle inspire toutes nos cachettes en fibres tressées et nos petits jouets calmes à grignoter.
            </p>

            <div className="mt-6 space-y-3.5">
              <p className="text-sm font-semibold text-foret">
                Les deux fétiches de Freya
              </p>
              {freyaPicks.map((product) => (
                <RabbitProductPick key={product.handle} product={product} />
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
