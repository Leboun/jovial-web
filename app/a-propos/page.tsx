import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JoviHero from "@/components/JoviHero";

// Page « Qui est derrière Jovial ? » (audit du site, lots 4 et 8, 15/12/2026).
// Texte écrit à partir du profil LinkedIn d'Esteban et de ce qu'il a raconté le 15/12/2026.
// Règles : à la 1re personne, rien d'inventé, Jovial n'est pas présenté comme breton (appli nationale).
const TITLE = "Qui est derrière Jovial ? — Esteban Vialette, fondateur";
const DESCRIPTION =
  "Esteban Vialette a créé Jovial pour aider les lieux, les commerces et les associations à se faire connaître de ceux qui cherchent quoi faire près de chez eux.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/a-propos" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.getjovial.fr/a-propos",
    siteName: "Jovial",
    locale: "fr_FR",
    type: "profile",
    images: [{ url: "/esteban-vialette.jpg", width: 800, height: 1007, alt: "Esteban Vialette, fondateur de Jovial" }],
  },
};

const path = [
  {
    when: "Depuis toujours",
    title: "Le milieu associatif de mon village",
    desc: "J'ai toujours baigné dans le milieu associatif de mon village. J'y ai vu à quel point une association ou un commerce fait vivre un endroit.",
  },
  {
    when: "Pendant mes études",
    title: "Trésorier et président d'une association étudiante",
    desc: "Gérer un budget, porter des projets, embarquer des bénévoles : j'ai appris de l'intérieur ce que demande la vie d'une association.",
  },
  {
    when: "2015",
    title: "Cornouailles anglaise",
    desc: "J'ai travaillé en Cornouailles, en Angleterre.",
  },
  {
    when: "Hiver 2017-2018",
    title: "Laponie finlandaise",
    desc: "J'ai travaillé un hiver en Laponie, en Finlande.",
  },
  {
    when: "2020",
    title: "Master en communication événementielle et digitale",
    desc: "Diplômé de l'IAE d'Orléans.",
  },
  {
    when: "2022",
    title: "Chargé de partenariats au Festival Interceltique de Lorient",
    desc: "Dans les coulisses d'un grand festival : trouver de nouveaux partenaires, négocier avec eux des contrats sur une ou plusieurs années, puis faire vivre ces partenariats pendant l'événement. J'y ai appris à construire des relations qui durent.",
  },
  {
    when: "2023",
    title: "Chargé de partenariats grands comptes chez The SeaCleaners",
    desc: "Pour cette ONG de protection des océans, je m'occupais des grands comptes : convaincre des entreprises de s'engager à nos côtés, puis les accompagner et les fidéliser dans la durée.",
  },
  {
    when: "Aujourd'hui",
    title: "Jovial",
    desc: "J'ai quitté un poste stable pour me lancer. Un choix qui peut faire un peu peur, mais ce projet me tenait trop à cœur pour ne pas le tenter.",
  },
];

const promises = [
  "Configurer ta fiche avec toi, si tu le souhaites.",
  "Répondre moi-même à tes messages.",
  "Venir à la rencontre des lieux, ville par ville, sur le terrain.",
];

export default function AProposPage() {
  return (
    <>
      <section className="relative jovial-block text-white pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-14">
          <div className="relative shrink-0">
            <div className="w-56 sm:w-64 rounded-3xl border-4 border-[#242D41] shadow-[8px_8px_0_#242D41] overflow-hidden bg-white rotate-[-2deg]">
              <Image
                src="/esteban-vialette.jpg"
                alt="Esteban Vialette, fondateur de Jovial"
                width={800}
                height={1007}
                sizes="256px"
                priority
                className="w-full h-auto"
              />
            </div>
            <div className="hidden md:block absolute -bottom-12 -left-16">
              <JoviHero width={110} />
            </div>
          </div>
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-white/20">
              👋 À propos
            </div>
            <h1 className="font-display text-5xl sm:text-6xl leading-[1.02] mb-5">
              Qui est derrière <span className="text-[#8FD9CF]">Jovial&nbsp;?</span>
            </h1>
            <p className="text-white/85 text-xl leading-relaxed max-w-xl">
              Je m&apos;appelle <strong className="text-white">Esteban Vialette</strong>, et j&apos;ai créé Jovial, l&apos;appli qui te fait découvrir les sorties, les événements, les lieux et les commerces près de chez toi.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-black mb-6 jovial-grad-text leading-tight uppercase text-center">
            Pourquoi Jovial
          </h2>
          <div className="space-y-5 text-lg text-gray-700 leading-relaxed">
            <p>
              J&apos;adore découvrir de nouveaux lieux, rencontrer de nouvelles personnes et passer du bon temps. J&apos;ai vécu un peu partout : des petits villages aux villes moyennes, jusqu&apos;à Paris. Et partout, j&apos;ai fait le même constat : il se passe plein de choses près de chez nous, mais on passe souvent à côté.
            </p>
            <p className="text-2xl font-black text-[#2B4E93] leading-snug">
              Le problème, ce n&apos;est pas qu&apos;« il n&apos;y a rien à faire ». C&apos;est qu&apos;on ne le sait pas.
            </p>
            <p>
              Il manquait une appli pour ça : un seul endroit où trouver ce qui se passe autour de soi, et en profiter. Jovial est né de là. D&apos;un côté, aider les commerçants, les associations et tous ceux qui font vivre un lieu à se faire connaître, et à développer leur activité. De l&apos;autre, permettre à chacun de trouver en un coup d&apos;œil quoi faire autour de soi, et de réserver au même endroit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#FFF3DE]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-black mb-12 jovial-grad-text leading-tight uppercase text-center">
            Mon parcours
          </h2>
          <ol className="relative border-l-4 border-[#242D41] ml-3 space-y-8">
            {path.map((p) => (
              <li key={p.title} className="pl-8 relative">
                <span className="absolute -left-[14px] top-1.5 w-6 h-6 rounded-full bg-[#EF6731] border-4 border-[#242D41]" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-orange-deep">{p.when}</p>
                <h3 className="font-black text-xl text-[#242D41] mt-1">{p.title}</h3>
                <p className="text-gray-600 leading-relaxed mt-1">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-3xl p-8 sm:p-10 shadow-[6px_6px_0_#242D41]">
            <h2 className="text-3xl font-black text-[#242D41] mb-2">Ce que je m&apos;engage à faire pour les premiers lieux</h2>
            <p className="text-gray-600 mb-6">Jovial démarre : chaque lieu qui nous rejoint maintenant compte vraiment.</p>
            <ul className="space-y-3">
              {promises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-lg text-[#242D41]">
                  <span className="mt-1 text-[#2F7D73] font-black" aria-hidden="true">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#2B4E93] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Tu fais vivre un lieu, un commerce, une asso ou un événement&nbsp;?</h2>
          <p className="text-white/80 text-lg mb-8">
            Ou tu as simplement un avis, un conseil, une idée ? Écris-moi à{" "}
            <a href="mailto:hello@getjovial.fr" className="underline font-semibold text-white">hello@getjovial.fr</a>, j&apos;adorerais échanger.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/etablissements" className="inline-flex items-center justify-center btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
              Jovial pour les établissements
            </Link>
            <Link href="/associations" className="inline-flex items-center justify-center btn-cream font-bold px-8 py-4 rounded-2xl text-lg">
              Jovial pour les associations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
