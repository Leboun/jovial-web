import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";
import { DEMO_BOOKING_URL } from "@/lib/appLinks";

// Audit du site, lot 8 (15/12/2026) : page Contact, un point d'entrée par besoin.
const TITLE = "Contact — Jovial";
const DESCRIPTION = "Écrire à Jovial, réserver une démo pour ton lieu ou ton asso, inscrire ton lieu, ou nous contacter pour la presse.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/contact", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

const cards = [
  { icon: "✉️", title: "Une question, une idée, un souci", desc: "Écris-nous, on te répond nous-mêmes.", href: "mailto:hello@getjovial.fr", cta: "hello@getjovial.fr", external: true },
  { icon: "📅", title: "Une démo de 30 min", desc: "Pour un lieu ou une asso : on regarde ensemble ce que Jovial peut t'apporter.", href: DEMO_BOOKING_URL, cta: "Choisir un créneau", external: true },
  { icon: "🏪", title: "Inscrire mon lieu ou mon asso", desc: "Toutes les offres sont gratuites jusqu'au 30 juin 2027.", href: "https://pro.getjovial.fr/establishment/start", cta: "Commencer l'inscription", external: true },
  { icon: "📰", title: "Presse", desc: "Logo, photos et présentation de Jovial.", href: "/presse", cta: "Espace presse", external: false },
];

export default function ContactPage() {
  return (
    <>
      <SimplePageHero badge="💬 Contact" title="Parlons-en," accent="simplement." intro={<p>Une vraie personne te répond, pas un robot.</p>} />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
          {cards.map((c) => {
            const cls = "inline-flex items-center min-h-11 mt-4 font-bold text-[#2B4E93] underline underline-offset-4 break-all";
            return (
              <div key={c.title} className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl p-6 shadow-[4px_4px_0_#242D41]">
                <p className="text-3xl mb-3" aria-hidden="true">{c.icon}</p>
                <h2 className="font-black text-lg text-[#242D41] mb-2">{c.title}</h2>
                <p className="text-gray-700 leading-relaxed">{c.desc}</p>
                {c.external ? <a href={c.href} className={cls}>{c.cta} →</a> : <Link href={c.href} className={cls}>{c.cta} →</Link>}
              </div>
            );
          })}
        </div>
        <p className="max-w-4xl mx-auto text-center text-[#6B6152] mt-10">
          Une question sur un billet ? Regarde d&apos;abord la <Link href="/aide" className="underline font-semibold text-[#2B4E93]">page d&apos;aide</Link>.
        </p>
      </section>
    </>
  );
}
