import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JoviHero from "@/components/JoviHero";
import { FOUNDER_LINKEDIN_URL } from "@/lib/appLinks";

// Page « Qui est derrière Jovial ? » (audit du site, lots 4 et 8, 15/12/2026).
// Texte écrit à partir du profil LinkedIn d'Esteban et de ce qu'il a raconté le 15/12/2026.
// Règles : à la 1re personne, rien d'inventé, Jovial n'est pas présenté comme breton (appli nationale).
// 16/12/2026 : frise « Mon parcours » retirée à la demande d'Esteban (« ça fait pas pro ») ; son parcours
// détaillé est sur LinkedIn. Aucune information inutile, et aucune promesse qu'il ne pourrait pas tenir
// pour tous les lieux (configurer leur fiche, aller les voir sur place).
// Une seule phrase sur son expérience, validée par Esteban le 16/12/2026 : il préfère « des rôles clés dans
// des conseils d'administration d'associations » à « président d'une association étudiante ».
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
            <a
              href={FOUNDER_LINKEDIN_URL}
              target="_blank"
              rel="noopener"
              className="inline-block mt-6 font-semibold text-white underline underline-offset-4 hover:text-[#FFE8BF]"
            >
              Mon parcours sur LinkedIn →
            </a>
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
            <p className="text-2xl font-black text-[#2B4E93] leading-snug text-balance">
              Le problème, ce n&apos;est pas qu&apos;«&nbsp;il n&apos;y a rien à faire&nbsp;». C&apos;est qu&apos;on ne le sait pas.
            </p>
            <p>
              Il manquait une appli pour ça : un seul endroit où trouver ce qui se passe autour de soi, et en profiter. Jovial est né de là. D&apos;un côté, aider les commerçants, les associations et tous ceux qui font vivre un lieu à se faire connaître, et à développer leur activité. De l&apos;autre, permettre à chacun de trouver en un coup d&apos;œil quoi faire autour de soi, et de réserver au même endroit.
            </p>
            <p>
              Avant Jovial, j&apos;ai monté des partenariats pour le Festival Interceltique de Lorient, puis pour l&apos;ONG The&nbsp;SeaCleaners. J&apos;ai aussi occupé des rôles clés dans les conseils d&apos;administration de plusieurs associations. Les événements et les associations, je les connais de l&apos;intérieur.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#2B4E93] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">Tu fais vivre un lieu, un commerce, une asso ou un événement&nbsp;?</h2>
          <p className="text-white/80 text-lg mb-8 text-balance">
            Ou tu as simplement un avis, un conseil, une idée ? <span className="whitespace-nowrap">Écris-moi</span> à{" "}
            <a href="mailto:hello@getjovial.fr" className="underline font-semibold text-white">hello@getjovial.fr</a> : c&apos;est moi qui te réponds.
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
