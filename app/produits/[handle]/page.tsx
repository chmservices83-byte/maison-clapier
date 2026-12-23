import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ManagerNote } from "@/components/manager-note";
import {
  FREE_SHIPPING_THRESHOLD,
  RABBIT_PROFILES,
  formatPrice,
  getProduct,
  products,
  savings,
} from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Produit introuvable | Maison Clapier" };
  return {
    title: product.seoTitle,
    description: product.seoDescription,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const complementary = product.complementaryHandle
    ? getProduct(product.complementaryHandle)
    : undefined;
  const saved = savings(product);
  const testerNames = product.testedBy
    .map((id) => RABBIT_PROFILES[id].name)
    .join(", ");

  return (
    <article className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-16">
      <nav aria-label="Fil d'Ariane" className="text-sm text-encre-douce">
        <Link href="/" className="hover:text-foret">
          Accueil
        </Link>
        <span className="mx-2">/</span>
        <Link href="/#catalogue" className="hover:text-foret">
          Catalogue
        </Link>
        <span className="mx-2">/</span>
        <span className="text-encre">{product.title}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-12">
        <div className="space-y-4">
          <div className={`relative overflow-hidden rounded-3xl border border-bordure bg-sauge-pale/45 ${product.imageRatio === "landscape" ? "aspect-[4/3]" : "aspect-square"}`}>
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-miel">{product.type}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-encre sm:text-5xl">
            {product.title}
          </h1>
          <p className="mt-2 text-sm font-medium text-foret">
            {product.material}
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl font-semibold text-encre">
              {formatPrice(product.price)}
            </span>
            {saved > 0 ? (
              <span className="text-base text-encre-douce line-through">
                {formatPrice(product.compareAt)}
              </span>
            ) : null}
            {saved > 0 ? (
              <span className="text-sm font-medium text-miel">
                Économie de {formatPrice(saved)}
              </span>
            ) : null}
          </div>

          <p className="mt-5 text-base leading-relaxed text-encre-douce">
            {product.lead}
          </p>

          {/* Tested by our rabbits block */}
          <div className="mt-6 flex items-start gap-3.5 rounded-2xl border border-bordure bg-sauge-pale/60 p-4">
            <div className="flex shrink-0 -space-x-2">
              {product.testedBy.map((id) => {
                const rabbit = RABBIT_PROFILES[id];
                return (
                  <span
                    key={id}
                    className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-craie bg-craie"
                  >
                    <Image
                      src={rabbit.avatar}
                      alt={rabbit.avatarAlt}
                      fill
                      sizes="44px"
                      className={`object-cover ${rabbit.avatarPosition}`}
                    />
                  </span>
                );
              })}
            </div>
            <div>
              <p className="text-sm font-semibold text-encre">
                Validé par {testerNames}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-encre-douce">
                {product.rabbitNote}
              </p>
            </div>
          </div>

          {product.contents ? (
            <div className="mt-6 rounded-2xl border border-bordure bg-craie p-5">
              <h2 className="font-display text-xl font-semibold text-encre">
                Ce que contient ce coffret
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-encre-douce">
                {product.contents.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AddToCartButton handle={product.handle} className="min-h-12 px-7" />
            <Link
              href="/liste-attente"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-foret px-6 text-sm font-medium text-foret transition-colors hover:bg-sauge-pale"
            >
              Être prévenu du premier drop
            </Link>
          </div>

          <p className="mt-4 text-xs text-encre-douce">
            Livraison offerte dès {FREE_SHIPPING_THRESHOLD} € d&apos;achat — Paiement activé à l&apos;ouverture de la boutique.
          </p>

          <ManagerNote product={product} />
        </div>
      </div>

      <div className="mt-16 grid gap-8 border-t border-bordure pt-12 md:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-semibold text-encre sm:text-3xl">
            Pourquoi les lapins l&apos;adorent
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-encre-douce sm:text-base">
            {product.why.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-encre sm:text-3xl">
            Sécurité et matières
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-encre-douce sm:text-base">
            {product.safety}
          </p>
        </section>

        <section className="rounded-2xl border border-bordure bg-sauge-pale/60 p-6">
          <h2 className="font-display text-2xl font-semibold text-encre">
            Le mot de Margaux
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-encre-douce sm:text-base">
            {product.margaux}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-encre sm:text-3xl">
            Conseils d&apos;utilisation
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-encre-douce sm:text-base">
            {product.tips.map((item) => (
              <li key={item}>— {item}</li>
            ))}
          </ul>
        </section>
      </div>

      {complementary ? (
        <aside className="mt-16 grid items-center gap-6 rounded-3xl border border-bordure bg-sauge-pale/45 p-6 md:grid-cols-[180px_1fr_auto]">
          <Link
            href={`/produits/${complementary.handle}`}
            className={`relative block overflow-hidden rounded-2xl border border-bordure bg-craie ${complementary.imageRatio === "landscape" ? "aspect-[4/3]" : "aspect-square"}`}
          >
            <Image
              src={complementary.image}
              alt={complementary.imageAlt}
              fill
              sizes="180px"
              className="object-cover"
            />
          </Link>
          <div>
            <p className="text-xs font-medium text-miel">Le coffret qui complète</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-encre">
              {complementary.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-encre">
              {formatPrice(complementary.price)}
              <span className="ml-2 font-normal text-encre-douce line-through">
                {formatPrice(complementary.compareAt)}
              </span>
            </p>
          </div>
          <Link
            href={`/produits/${complementary.handle}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-foret px-6 text-sm font-medium text-foret transition-colors hover:bg-craie"
          >
            Voir le coffret
          </Link>
        </aside>
      ) : null}
    </article>
  );
}
