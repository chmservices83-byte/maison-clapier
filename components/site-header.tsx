"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { useShop } from "@/components/shop-provider";

const NAV = [
  { href: "/#tribu", label: "La tribu" },
  { href: "/#salon", label: "Salon vidéo" },
  { href: "/#catalogue", label: "Catalogue" },
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/marque", label: "Marque" },
];

export function SiteHeader() {
  const { itemCount, openCart, managerMode, toggleManager } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-bordure bg-craie/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
        <Link href="/" className="inline-flex min-h-11 items-center">
          <BrandLogo variant="dark" size="md" />
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm font-medium text-encre-douce lg:flex"
          aria-label="Navigation principale"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foret"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleManager}
            aria-pressed={managerMode}
            className={`hidden min-h-11 rounded-full border px-3.5 text-xs font-medium transition-colors sm:inline-flex sm:items-center ${
              managerMode
                ? "border-foret bg-foret text-craie"
                : "border-bordure bg-craie text-encre-douce hover:border-foret hover:text-encre"
            }`}
          >
            Vue Gérant
          </button>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foret px-4 text-sm font-medium text-foret transition-colors hover:bg-sauge-pale"
          >
            <span>Panier</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-foret px-1.5 text-xs text-craie">
              {itemCount}
            </span>
          </button>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-full border border-bordure px-3.5 text-sm font-medium text-encre lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Fermer" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="menu-mobile"
          className="border-t border-bordure bg-craie px-5 py-4 lg:hidden"
          aria-label="Navigation mobile"
        >
          <ul className="flex flex-col gap-1 text-base font-medium">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-11 items-center text-encre hover:text-foret"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/liste-attente"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center text-foret"
              >
                Rejoindre la liste d&apos;attente
              </Link>
            </li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => {
                  toggleManager();
                  setMenuOpen(false);
                }}
                aria-pressed={managerMode}
                className="inline-flex min-h-11 items-center rounded-full border border-bordure px-4 text-sm text-encre-douce"
              >
                {managerMode ? "Quitter la vue gérant" : "Activer la vue gérant"}
              </button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
