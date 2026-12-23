"use client";

import { useState } from "react";
import { useShop } from "@/components/shop-provider";

export function AddToCartButton({
  handle,
  className = "",
}: {
  handle: string;
  className?: string;
}) {
  const { addItem } = useShop();
  const [justAdded, setJustAdded] = useState(false);

  function handleClick() {
    addItem(handle);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-11 items-center justify-center rounded-full bg-foret px-5 text-sm font-medium text-craie transition-colors hover:bg-foret-hover ${className}`}
    >
      {justAdded ? "Ajouté au panier" : "Ajouter au panier"}
    </button>
  );
}
