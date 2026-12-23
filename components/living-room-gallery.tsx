import { AmbientVideo } from "@/components/ambient-video";

const CLIPS = [
  {
    id: "ashura-persil",
    title: "Persil frais au salon",
    rabbit: "Ashura",
    note: "L'instant fraîcheur préféré d'Ashura : zéro plastique, juste des herbes et du temps calme sur le tapis.",
    src: "/videos/rabbits/ashura-persil.mp4",
    poster: "/videos/rabbits/ashura-persil-poster.jpg",
    ariaLabel: "Vidéo verticale d'Ashura mangeant du persil frais",
  },
  {
    id: "freya-sieste",
    title: "La vraie sieste de confiance",
    rabbit: "Freya",
    note: "Quand une lapine craintive s'endort sur le flanc, on sait que son environnement est apaisé et sécurisant.",
    src: "/videos/rabbits/freya-sieste.mp4",
    poster: "/videos/rabbits/freya-sieste-poster.jpg",
    ariaLabel: "Vidéo verticale de Freya endormie sur le côté sur son tapis",
  },
  {
    id: "athena-portrait",
    title: "Athéna au repos",
    rabbit: "Athéna",
    note: "Installée dans son coin du salon, Athéna reste parfaitement calme pendant que la caméra s'approche.",
    src: "/videos/rabbits/athena-portrait.mp4",
    poster: "/videos/rabbits/athena-portrait-poster.jpg",
    ariaLabel: "Vidéo verticale d'Athéna au repos dans son coin du salon, la caméra s'approchant doucement",
  },
];

export function LivingRoomGallery() {
  return (
    <section id="salon" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-encre sm:text-4xl md:text-5xl">
            Dans le salon de Margaux
          </h2>
          <p className="mt-3 text-base leading-relaxed text-encre-douce sm:text-lg">
            Pas de studio ni de mise en scène artificielle : des moments filmés tels quels au quotidien, en format vertical, avant le lancement de nos vidéos TikTok et Instagram.
          </p>
        </div>
        <p className="text-sm text-encre-douce">
          Comptes créateur : <span className="font-medium text-encre">[À FOURNIR — @ TikTok &amp; Instagram]</span>
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {CLIPS.map((clip, index) => (
          <figure
            key={clip.id}
            className={`flex flex-col ${index === 1 ? "md:mt-6" : ""}`}
          >
            <AmbientVideo
              src={clip.src}
              poster={clip.poster}
              ariaLabel={clip.ariaLabel}
              autoPlay
              aspectClass="aspect-[9/16]"
              className="rounded-3xl border border-bordure"
              caption={clip.rabbit}
            />
            <figcaption className="mt-4">
              <h3 className="font-display text-xl font-semibold text-encre">
                {clip.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-encre-douce">
                {clip.note}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
