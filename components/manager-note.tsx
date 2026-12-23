"use client";

import { formatPercent, formatPrice, marginPercent, type Product } from "@/lib/products";
import { useShop } from "@/components/shop-provider";

export function ManagerNote({ product }: { product: Product }) {
  const { managerMode } = useShop();
  if (!managerMode) return null;

  return (
    <aside className="mt-5 border border-line bg-avoine px-4 py-3 text-sm text-encre">
      <p className="font-medium">Vue gérant · estimation interne</p>
      <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-encre-soft">
        <dt>Prix d&apos;achat estimé</dt>
        <dd className="text-right text-encre">{formatPrice(product.estimatedCost)}</dd>
        <dt>Prix de vente TTC</dt>
        <dd className="text-right text-encre">{formatPrice(product.price)}</dd>
        <dt>Marge brute estimée</dt>
        <dd className="text-right text-encre">{formatPercent(marginPercent(product))}</dd>
        <dt>Canal fournisseur</dt>
        <dd className="text-right text-encre">{product.supplier}</dd>
      </dl>
    </aside>
  );
}
