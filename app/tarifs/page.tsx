import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";

// Audit du site, lot 8 (15/12/2026) : page Tarifs, toutes les règles d'argent au même endroit.
// Les prix doivent rester identiques à ceux de /etablissements et /associations (et aux CGV).
const TITLE = "Tarifs Jovial Pro — établissements et associations";
const DESCRIPTION =
  "Prix des offres Jovial Pro pour les établissements et les associations, commissions sur la billetterie et les bons plans : tout est gratuit jusqu'au 30 juin 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tarifs" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/tarifs", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

const venueOffers = [
  { name: "Visibilité", year: "290 € HT / an", month: "ou 29,99 € HT / mois", what: "Ta fiche sur la carte, 3 tags d'activités, 4 événements par an.", recommended: false },
  { name: "Rayonnement", year: "490 € HT / an", month: "ou 49,99 € HT / mois", what: "Événements illimités, rappels J-1 et H-1, Club Jovial, mise en avant.", recommended: true },
  { name: "Pro", year: "790 € HT / an", month: "ou 79,99 € HT / mois", what: "Tout Rayonnement, statistiques détaillées, plus de mise en avant, notification de proximité.", recommended: false },
];

const assoOffers = [
  { name: "Asso Découverte", year: "0 €", month: "gratuit, sans limite de durée", what: "Ta fiche, ton premier événement de l'année, la billetterie.", recommended: false },
  { name: "Asso Active", year: "90 € HT / an", month: "offerte jusqu'au 30 juin 2027", what: "Épingle permanente sur la carte, jusqu'à 6 événements par an, Club Jovial.", recommended: true },
  { name: "Asso Rayonnement", year: "190 € HT / an", month: "offerte jusqu'au 30 juin 2027", what: "Événements illimités, mise en avant chaque semestre, statistiques.", recommended: false },
];

const commissions = [
  ["Billet ou réservation payé", "5 % TTC du prix, prélevés à la vente"],
  ["Billet gratuit (inscription)", "0 €"],
  ["Bon plan vendu dans l'appli", "10 % TTC, seulement s'il se vend"],
  ["Frais de carte (Stripe)", "environ 1,5 % + 0,25 € par paiement, à la charge du lieu"],
  ["Frais ajoutés à l'acheteur", "aucun : le prix affiché est le prix payé"],
];

function OfferTable({ title, offers, href }: { title: string; offers: typeof venueOffers; href: string }) {
  return (
    <div>
      <h2 className="text-3xl sm:text-4xl font-black mb-6 jovial-grad-text leading-tight uppercase">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {offers.map((o) => (
          <div key={o.name} className={`relative bg-[#FFF7EA] rounded-2xl border-2 p-6 ${o.recommended ? "border-[#EF6731] shadow-[4px_4px_0_#242D41]" : "border-[#EAD2A6]"}`}>
            {o.recommended && (
              <span className="absolute -top-3 left-6 text-xs font-bold px-3 py-1 rounded-full bg-[#EF6731] text-[#242D41]">★ Recommandée</span>
            )}
            <p className="font-black text-lg text-[#242D41]">{o.name}</p>
            <p className="text-2xl font-black text-[#2B4E93] mt-2">{o.year}</p>
            <p className="text-sm text-[#6B6152]">{o.month}</p>
            <p className="text-gray-700 mt-3 leading-relaxed">{o.what}</p>
          </div>
        ))}
      </div>
      <Link href={href} className="inline-block mt-5 font-bold text-[#2B4E93] underline underline-offset-4">
        Le détail de chaque offre →
      </Link>
    </div>
  );
}

export default function TarifsPage() {
  return (
    <>
      <SimplePageHero
        badge="💶 Tarifs"
        title="Des prix affichés,"
        accent="pas de surprise."
        intro={
          <p>
            <strong className="text-white">Toutes les offres payantes sont gratuites jusqu&apos;au 30 juin 2027 inclus</strong> : rien n&apos;est débité avant le 1er juillet 2027. Prix hors taxes, TVA de 20 % en plus.
          </p>
        }
      />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto space-y-16">
          <OfferTable title="Établissements" offers={venueOffers} href="/etablissements#tarifs" />
          <p className="-mt-10 text-gray-700 bg-[#FFE8BF] rounded-2xl px-5 py-4">
            <strong>Offre fondateur (établissements) :</strong> -30 % sur la 1re année pour les 30 premiers lieux en annuel, -20 % du 31e au 100e, jusqu&apos;au 30 juin 2027. Automatique, sans code.
          </p>
          <OfferTable title="Associations" offers={assoOffers} href="/associations#tarifs" />
        </div>
      </section>

      <section className="py-16 px-6 bg-[#FFF3DE]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-6 jovial-grad-text leading-tight uppercase">Commissions sur les ventes</h2>
          <dl className="bg-white border-2 border-[#242D41] rounded-2xl divide-y divide-[#EAD2A6] shadow-[4px_4px_0_#242D41]">
            {commissions.map(([k, v]) => (
              <div key={k} className="flex flex-col sm:flex-row sm:justify-between gap-1 px-5 py-4">
                <dt className="font-bold text-[#242D41]">{k}</dt>
                <dd className="text-gray-700 sm:text-right">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-[#6B6152] text-sm mt-4 leading-relaxed">
            L&apos;argent des ventes est versé directement sur le compte Stripe du lieu ; Jovial envoie chaque mois une facture récapitulative de ses commissions. En cas de remboursement, Jovial rend sa commission (voir les{" "}
            <Link href="/cgv" className="underline">CGV</Link>).
          </p>
          <p className="mt-6">
            <Link href="/etablissements#simulateur" className="font-bold text-[#2B4E93] underline underline-offset-4">
              Calculer ce que tu gardes sur tes ventes →
            </Link>
          </p>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#2B4E93] text-white text-center">
        <h2 className="text-3xl font-black mb-6">Une question sur les prix ?</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://pro.getjovial.fr/establishment/start" className="inline-flex items-center justify-center btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
            Inscrire mon lieu ou mon asso
          </a>
          <Link href="/etablissements#contact" className="inline-flex items-center justify-center btn-cream font-bold px-8 py-4 rounded-2xl text-lg">
            Demander une démo
          </Link>
        </div>
      </section>
    </>
  );
}
