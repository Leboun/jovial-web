import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";
import { PREMIUM_ENABLED } from "@/lib/features";

// Audit du site, lot 8 (15/12/2026) : page Tarifs, toutes les règles d'argent au même endroit.
// Refonte du 16/12/2026 : c'est désormais le SEUL endroit avec le détail des offres des établissements
// (la grille a quitté /etablissements, qui ne parle plus que de ce que le lieu gagne).
// Les prix doivent rester identiques à ceux de /associations, de Jovial Pro et des CGV.
const TITLE = "Tarifs Jovial Pro — établissements et associations";
const DESCRIPTION =
  "Prix des offres Jovial Pro pour les établissements et les associations, commissions sur la billetterie et les bons plans : tout est gratuit jusqu'au 30 juin 2027.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tarifs" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/tarifs", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

// « Choisir X » ouvre directement l'inscription avec l'offre déjà choisie (audit 04/12/2026).
function offerSignupHref(offer: "visibilite" | "rayonnement" | "pro") {
  const next = `/establishment/subscription/${offer}?interval=year`;
  return `https://pro.getjovial.fr/establishment/signup?offer=${offer}&interval=year&next=${encodeURIComponent(next)}`;
}

// Ce qui est commun aux 3 offres, dit une seule fois au-dessus des cartes (audit, lot 2, C10).
const includedInAll = [
  "Fiche complète (photos, horaires, réseaux sociaux)",
  "Sur la carte et dans les recherches Jovial",
  "Réservations et billetterie : vente, contrôle des billets, remboursements",
  "Bons plans pour remplir tes créneaux calmes",
  PREMIUM_ENABLED ? "Avantage pour les membres Jovial+ (ta clé pour rester sur la carte)" : "Avantage pour les utilisateurs Jovial (ta clé pour rester sur la carte)",
  "Kit de communication",
];

// Après le 30 juin 2027 : engagement au mois ou à l'année selon la formule (précision d'Esteban, 16/12/2026).
const plans = [
  {
    name: "Visibilité",
    badge: null,
    tagline: "Présence essentielle",
    price: "290 €",
    monthly: "ou 29,99 € HT / mois",
    saving: "Tu économises 19 % à l'année",
    desc: "Pour être présent sur Jovial, afficher ta fiche et publier jusqu'à 4 événements par an.",
    popular: false,
    features: [
      "3 tags d'activités mis en avant",
      "4 événements par an dans l'agenda Jovial",
    ],
    href: offerSignupHref("visibilite"),
  },
  {
    name: "Rayonnement",
    badge: "Recommandée",
    tagline: "Animation locale",
    price: "490 €",
    monthly: "ou 49,99 € HT / mois",
    saving: "Tu économises 18 % à l'année",
    desc: "Pour animer régulièrement ton établissement, engager ta communauté et gagner en visibilité locale.",
    popular: true,
    features: [
      "Tout ce qui est inclus dans Visibilité",
      "Événements illimités dans l'agenda Jovial",
      "Rappels automatiques la veille et 1 h avant (réservations et événements)",
      "Accès et animation du Club Jovial",
      "2 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par an (24 h en tête d'Explore dans ta zone)",
    ],
    href: offerSignupHref("rayonnement"),
  },
  {
    name: "Pro",
    badge: "Le plus complet",
    tagline: "Pilotage complet",
    price: "790 €",
    monthly: "ou 79,99 € HT / mois",
    saving: "Tu économises 18 % à l'année",
    desc: "Pour piloter ta présence, tes réservations et tes prises de parole avec les outils les plus complets.",
    popular: false,
    features: [
      "Tout ce qui est inclus dans Rayonnement",
      "Club Jovial avec administration complète",
      "6 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par mois (24 h en tête d'Explore dans ta zone)",
      "1 notification de proximité ciblée par an (accord utilisateurs)",
      "Statistiques détaillées en temps réel : vues, favoris, réservations, billets et taux de conversion",
    ],
    href: offerSignupHref("pro"),
  },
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

export default function TarifsPage() {
  return (
    <>
      <SimplePageHero
        badge="💶 Tarifs"
        title="Des prix affichés,"
        accent="pas de surprise."
        intro={
          <p>
            <strong className="text-white">Toutes les offres payantes sont gratuites jusqu&apos;au 30 juin 2027 inclus</strong> : rien n&apos;est prélevé avant le 1er juillet 2027. Prix hors taxes, TVA de 20 % en plus.
          </p>
        }
      />

      {/* Établissements : le socle commun, puis les 3 offres détaillées. */}
      <section id="etablissements" className="py-16 px-6 bg-white scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-2 jovial-grad-text leading-tight uppercase">Établissements</h2>
          <p className="text-gray-600 mb-8">Au mois, ou à l&apos;année pour économiser.</p>

          <div className="mb-10 bg-[#FFF7EA] border-2 border-[#EAD2A6] rounded-2xl px-6 py-5">
            <p className="font-bold text-[#242D41] mb-3">Inclus dans toutes les offres</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {includedInAll.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check size={15} className="shrink-0 mt-0.5 text-green-600" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-[#FFF7EA] rounded-2xl border-2 p-7 flex flex-col ${plan.popular ? "border-[#EF6731] shadow-[4px_4px_0_#242D41]" : "border-[#EAD2A6]"}`}
              >
                {plan.badge && (
                  <span
                    className="absolute -top-3 left-6 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap"
                    style={plan.popular ? { backgroundColor: "#EF6731", color: "#242D41" } : { backgroundColor: "#5CB6AC", color: "#fff" }}
                  >
                    {plan.popular ? "★" : "✦"} {plan.badge}
                  </span>
                )}
                <p className="font-black text-lg text-[#242D41]">Offre {plan.name}</p>
                <p className="text-[#6B6152] text-xs font-semibold uppercase tracking-wider mt-0.5">{plan.tagline}</p>
                <p className="mt-3">
                  <span className="text-3xl font-black text-[#242D41]">{plan.price}</span>{" "}
                  <span className="text-[#6B6152] text-sm">HT / an</span>
                </p>
                <p className="text-[#6B6152] text-sm">{plan.monthly}</p>
                <span className="self-start inline-block mt-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{plan.saving}</span>
                <p className="text-gray-600 text-sm mt-3 leading-relaxed">{plan.desc}</p>
                <ul className="space-y-2.5 mt-5 mb-7 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <Check size={15} className="shrink-0 mt-0.5 text-green-600" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={plan.href}
                  className={`block text-center font-semibold py-3 rounded-xl transition-colors ${plan.popular ? "btn-orange" : "border border-[#2B4E93] text-[#2B4E93] hover:bg-[#2B4E93] hover:text-white"}`}
                >
                  Choisir {plan.name} →
                </a>
              </div>
            ))}
          </div>

          <p className="mt-10 text-gray-700 bg-[#FFE8BF] rounded-2xl px-5 py-4">
            <strong>Offre fondateur :</strong> -30 % sur la 1re année pour les 30 premiers lieux qui choisissent l&apos;année, -20 % du 31e au 100e, jusqu&apos;au 30 juin 2027. Automatique, sans code.
          </p>
        </div>
      </section>

      {/* Associations : résumé, le détail reste sur /associations. */}
      <section className="py-16 px-6 bg-[#FFF3DE]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-6 jovial-grad-text leading-tight uppercase">Associations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {assoOffers.map((o) => (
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
          <Link href="/associations#tarifs" className="inline-block mt-5 font-bold text-[#2B4E93] underline underline-offset-4">
            Le détail de chaque offre →
          </Link>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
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
