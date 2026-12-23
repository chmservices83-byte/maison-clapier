import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24">
      <h1 className="font-display text-5xl">Cette page n&apos;existe pas</h1>
      <p className="mt-4 text-encre-soft">Le catalogue Maison Clapier est toujours là.</p>
      <Link href="/" className="mt-8 inline-flex min-h-12 items-center bg-sauge px-6 text-sm text-lin">
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
