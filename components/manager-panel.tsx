"use client";

import { useShop } from "@/components/shop-provider";
import { formatPercent, formatPrice, marginPercent, products } from "@/lib/products";

export function ManagerPanel() {
  const { managerMode } = useShop();

  if (!managerMode) return null;

  const averageMargin =
    products.reduce((sum, product) => sum + marginPercent(product), 0) / products.length;

  return (
    <section className="border-y border-bordure bg-sauge-pale" aria-labelledby="manager-title">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <h2 id="manager-title" className="font-display text-2xl font-semibold text-encre sm:text-3xl">
          Vue gérant — catalogue et marges estimées
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-encre-douce">
          Panneau interne pour Hugo et Margaux. Les prix d&apos;achat sont des estimations avant devis fournisseurs. Marge brute moyenne estimée : {formatPercent(averageMargin)}.
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-bordure text-encre-douce">
                <th className="py-2 pr-4 font-medium">Produit</th>
                <th className="py-2 pr-4 font-medium">Achat estimé</th>
                <th className="py-2 pr-4 font-medium">Vente TTC</th>
                <th className="py-2 pr-4 font-medium">Marge brute</th>
                <th className="py-2 font-medium">Canal recommandé</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.handle} className="border-b border-bordure/80">
                  <td className="py-3 pr-4 font-medium text-encre">{product.title}</td>
                  <td className="py-3 pr-4">{formatPrice(product.estimatedCost)}</td>
                  <td className="py-3 pr-4">{formatPrice(product.price)}</td>
                  <td className="py-3 pr-4">{formatPercent(marginPercent(product))}</td>
                  <td className="py-3 text-encre-douce">{product.supplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
