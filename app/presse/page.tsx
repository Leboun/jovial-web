import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";

// Audit du site, lot 8 (15/12/2026) : espace presse. Uniquement des faits vérifiés : dates de sortie
// sur les stores (lib/appLinks.ts), société (mentions légales), fondateur (page À propos). Aucun chiffre.
const TITLE = "Espace presse — Jovial";
const DESCRIPTION = "Présentation de Jovial, l'appli des sorties et activités près de chez toi, logo, mascotte, photo du fondateur et contact presse.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/presse" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/presse", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

const facts = [
  ["Ce que c'est", "Une appli gratuite pour trouver quoi faire près de chez soi : lieux, événements, activités, bons plans, avec la réservation et la billetterie au même endroit."],
  ["Pour les lieux", "Jovial Pro aide les commerces, les lieux et les associations à se faire connaître et à remplir leurs événements."],
  ["Sortie", "Sur l'App Store en octobre 2026, sur Google Play en novembre 2026."],
  ["Fondateur", "Esteban Vialette"],
  ["Société", "Jovial, SASU"],
];

const assets = [
  { src: "/logo-ombre-douce.png", file: "jovial-logo.png", label: "Logo", w: 1090, h: 667, bg: "bg-[#FFF3DE]" },
  { src: "/jovi-inverse.png", file: "jovial-mascotte-jovi.png", label: "Jovi, la mascotte", w: 1000, h: 1112, bg: "bg-[#2B4E93]" },
  { src: "/esteban-vialette.jpg", file: "esteban-vialette-fondateur-jovial.jpg", label: "Esteban Vialette, fondateur", w: 800, h: 1007, bg: "bg-[#FFF3DE]" },
  { src: "/mockup-app-carte.png", file: "jovial-appli-carte.png", label: "L'appli (la carte)", w: 1322, h: 1639, bg: "bg-[#FFF3DE]" },
];

export default function PressePage() {
  return (
    <>
      <SimplePageHero badge="📰 Presse" title="Jovial," accent="en quelques mots." intro={<p>Tout ce qu&apos;il faut pour parler de Jovial : présentation, visuels et contact.</p>} />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <dl className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl divide-y divide-[#EAD2A6] shadow-[4px_4px_0_#242D41]">
            {facts.map(([k, v]) => (
              <div key={k} className="grid sm:grid-cols-[160px_1fr] gap-1 sm:gap-4 px-5 py-4">
                <dt className="font-bold text-[#242D41]">{k}</dt>
                <dd className="text-gray-700">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[#6B6152]">
            L&apos;histoire du projet : <Link href="/a-propos" className="underline font-semibold text-[#2B4E93]">Qui est derrière Jovial ?</Link>
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#FFF3DE]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-black mb-8 jovial-grad-text uppercase text-center">Visuels à télécharger</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {assets.map((a) => (
              <div key={a.src} className="bg-white border-2 border-[#EAD2A6] rounded-2xl overflow-hidden flex flex-col">
                <div className={`${a.bg} h-44 flex items-center justify-center p-4`}>
                  <Image src={a.src} alt={a.label} width={a.w} height={a.h} className="max-h-36 w-auto object-contain" />
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="font-bold text-[#242D41]">{a.label}</p>
                  <a href={a.src} download={a.file} className="mt-auto pt-3 inline-flex items-center min-h-11 font-bold text-[#2B4E93] underline underline-offset-4">
                    Télécharger
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#2B4E93] text-white text-center">
        <h2 className="text-3xl font-black mb-3">Contact presse</h2>
        <p className="text-white/85 mb-6">Une interview, une question, un visuel en plus ? Esteban te répond directement.</p>
        <a href="mailto:hello@getjovial.fr" className="inline-flex items-center justify-center btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
          hello@getjovial.fr
        </a>
      </section>
    </>
  );
}
