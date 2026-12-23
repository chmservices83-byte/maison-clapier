import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { CartDrawer } from "@/components/cart-drawer";
import { ShopProvider } from "@/components/shop-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maison Clapier — Accessoires naturels pour lapins",
    template: "%s — Maison Clapier",
  },
  description:
    "La marque créateur de Margaux et de ses trois lapins béliers Ashura, Athéna et Freya. Accessoires naturels pour des lapins gentils, aimables et très heureux.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-craie text-encre">
        <ShopProvider>
          <p className="bg-foret px-4 py-2 text-center text-xs font-medium text-craie sm:text-sm">
            Aperçu privé Maison Clapier — Accessoires naturels testés au quotidien par Ashura, Athéna et Freya
          </p>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </ShopProvider>
      </body>
    </html>
  );
}
