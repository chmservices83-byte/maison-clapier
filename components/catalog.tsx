"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ManagerNote } from "@/components/manager-note";
import {
  CATEGORIES,
  RABBIT_PROFILES,
  formatPrice,
  products,
  savings,
  type CategoryId,
  type Product,
} from "@/lib/products";

function TestedByStrip({ product }: { product: Product }) {
  const names = product.testedBy.map((id) => RABBIT_PROFILES[id].name).join(", ");
  return (
    <div className="mt-3 flex items-center gap-2.5">
      <div className="flex -space-x-2">
        {product.testedBy.map((id) => {
          const rabbit = RABBIT_PROFILES[id];
          return (
            <span
              key={id}
              className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-craie bg-sauge-pale"
            >
              <Image
                src={rabbit.avatar}
                alt={rabbit.avatarAlt}
                fill
                sizes="28px"
                className={`object-cover ${rabbit.avatarPosition}`}
              />
            </span>
          );
        })}
      </div>
      <span className="text-xs font-medium text-encre-douce">
        Choisi avec {names}
      </span>
    </div>
  );
}

export function Catalog() {
  const [activeFilter, setActiveFilter] = useState<"tous" | CategoryId>("tous");

  const visible =
    activeFilter === "tous"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const spotlight =
    activeFilter === "tous" || activeFilter === "hydratation"
      ? visible.find((p) => p.handle === "fontaine-eau-sans-fil-inox")
      : undefined;

  const gridProducts = spotlight
    ? visible.filter((p) => p.handle !== spotlight.handle)
    : visible;

  return (
    <section id="catalogue" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-miel">
            Sélection par besoin — bois non traité, fibres naturelles et inox 304
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl md:text-5xl">
            Le catalogue Maison Clapier
          </h2>
          <p className="mt-3 text-base leading-relaxed text-encre-douce">
            Douze pièces choisies pour respecter les instincts d&apos;un lapin en liberté. Les photos et vidéos d&apos;Ashura, Athéna et Freya sont 100 % authentiques et non retouchées ; les visuels produits seuls sont en cours de validation fournisseurs.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrer les produits par besoin"
        >
          {CATEGORIES.map((filter) => {
            const active = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                  active
                    ? "border-foret bg-foret text-craie"
                    : "border-bordure bg-craie text-encre-douce hover:border-foret hover:text-encre"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Flagship Spotlight — Wireless 304 Stainless Steel Fountain */}
      {spotlight ? (
        <article className="mt-12 grid gap-8 overflow-hidden rounded-3xl border border-bordure bg-sauge-pale/55 p-5 sm:p-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:p-8">
          <Link
            href={`/produits/${spotlight.handle}`}
            className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-bordure bg-craie"
          >
            <Image
              src={spotlight.image}
              alt={spotlight.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 54vw"
              className="object-cover"
            />
          </Link>

          <div className="flex flex-col">
            <p className="text-sm font-medium text-miel">
              Pièce phare en préparation — zéro câble au sol
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl">
              <Link href={`/produits/${spotlight.handle}`} className="hover:text-foret">
                {spotlight.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm font-medium text-foret">
              {spotlight.material}
            </p>
            <p className="mt-4 text-base leading-relaxed text-encre-douce">
              {spotlight.lead}
            </p>
            <TestedByStrip product={spotlight} />

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-2xl font-semibold text-encre">
                {formatPrice(spotlight.price)}
              </span>
              {savings(spotlight) > 0 ? (
                <span className="text-sm text-encre-douce line-through">
                  {formatPrice(spotlight.compareAt)}
                </span>
              ) : null}
            </div>

            <ManagerNote product={spotlight} />

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <AddToCartButton handle={spotlight.handle} />
              <Link
                href={`/produits/${spotlight.handle}`}
                className="inline-flex min-h-11 items-center rounded-full border border-foret px-5 text-sm font-medium text-foret transition-colors hover:bg-craie"
              >
                Découvrir la fiche technique
              </Link>
            </div>
          </div>
        </article>
      ) : null}

      {/* Asymmetric breathing product grid */}
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {gridProducts.map((product) => {
          const displayImage = product.image;
          const displayAlt = product.imageAlt;
          const aspectClass =
            product.imageRatio === "landscape" ? "aspect-[4/3]" : "aspect-square";

          return (
            <article key={product.handle} className="flex h-full flex-col">
              <Link
                href={`/produits/${product.handle}`}
                className={`relative block overflow-hidden rounded-2xl border border-bordure bg-sauge-pale/45 ${aspectClass}`}
              >
                <Image
                  src={displayImage}
                  alt={displayAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </Link>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold leading-snug text-encre">
                  <Link href={`/produits/${product.handle}`} className="hover:text-foret">
                    {product.title}
                  </Link>
                </h3>
                <div className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
                  <span className="text-base font-semibold text-encre">
                    {formatPrice(product.price)}
                  </span>
                  {savings(product) > 0 ? (
                    <span className="text-xs text-encre-douce line-through">
                      {formatPrice(product.compareAt)}
                    </span>
                  ) : null}
                </div>
              </div>

              <p className="mt-1 text-xs font-medium text-miel">{product.material}</p>

              <p className="mt-2 text-sm leading-relaxed text-encre-douce">
                {product.lead}
              </p>

              <TestedByStrip product={product} />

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
          );
        })}
      </div>
    </section>
  );
}
