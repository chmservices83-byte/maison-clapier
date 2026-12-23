"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useShop } from "@/components/shop-provider";
import {
  FREE_SHIPPING_THRESHOLD,
  formatPrice,
} from "@/lib/products";

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    lines,
    subtotal,
    setQuantity,
    removeItem,
    lineProduct,
  } = useShop();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (cartOpen && !dialog.open) dialog.showModal();
    if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      closedby="any"
      className="ml-auto h-dvh max-h-dvh w-full max-w-md border-0 bg-lin p-0 text-encre shadow-none open:flex open:flex-col"
      onClose={closeCart}
      onClick={(event) => {
        if (event.target === dialogRef.current) closeCart();
      }}
    >
      <div className="flex items-start justify-between border-b border-line px-5 py-5">
        <div>
          <h2 id="cart-title" className="font-display text-3xl">
            Panier
          </h2>
          <p className="mt-1 text-sm text-encre-soft">Aperçu interne · paiement désactivé</p>
        </div>
        <button type="button" onClick={closeCart} className="min-h-10 px-2 text-sm">
          Fermer
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {lines.length === 0 ? (
          <p className="text-encre-soft">Votre panier est vide. Les coffrets et les accessoires vous attendent.</p>
        ) : (
          <ul className="flex flex-col gap-5">
            {lines.map((line) => {
              const product = lineProduct(line.handle);
              if (!product) return null;
              return (
                <li key={line.handle} className="flex gap-4">
                  <Link href={`/produits/${product.handle}`} onClick={closeCart} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-sauge-pale/45">
                    <Image src={product.image} alt={product.imageAlt} fill sizes="96px" className="object-contain" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/produits/${product.handle}`} onClick={closeCart} className="font-display text-xl leading-tight">
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm">{formatPrice(product.price)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <label className="sr-only" htmlFor={`qty-${product.handle}`}>
                        Quantité pour {product.title}
                      </label>
                      <input
                        id={`qty-${product.handle}`}
                        type="number"
                        min={1}
                        max={12}
                        value={line.quantity}
                        onChange={(event) =>
                          setQuantity(product.handle, Number(event.target.value))
                        }
                        className="h-10 w-16 border border-line bg-lin px-2"
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(product.handle)}
                        className="text-sm text-encre-soft underline underline-offset-4"
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="border-t border-line px-5 py-5">
        <div className="mb-2 flex justify-between text-sm">
          <span>Livraison offerte dès {formatPrice(FREE_SHIPPING_THRESHOLD)}</span>
          <span>{Math.round(progress)} %</span>
        </div>
        <div className="h-1.5 bg-avoine" aria-hidden="true">
          <div className="h-full bg-sauge" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-sm text-encre-soft">
          {remaining > 0
            ? `Plus que ${formatPrice(remaining)} pour la livraison offerte.`
            : "La livraison est offerte sur cette commande."}
        </p>
        <div className="mt-4 flex items-baseline justify-between">
          <span>Sous-total</span>
          <span className="font-display text-2xl">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-encre-soft">
          Le paiement est désactivé sur cet aperçu interne. La boutique est prévue pour Shopify.
        </p>
        <button
          type="button"
          disabled
          className="mt-4 min-h-12 w-full cursor-not-allowed bg-encre/40 text-sm text-lin"
        >
          Paiement indisponible
        </button>
      </div>
    </dialog>
  );
}
