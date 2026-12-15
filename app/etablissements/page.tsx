import { ArrowLeftRight, Check, CreditCard, Percent, QrCode, Receipt, RefreshCcw, Scale, Tag } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProspectForm from "@/components/ProspectForm";
import { DEMO_BOOKING_URL } from "@/lib/appLinks";
import StickyDemoBar from "@/components/StickyDemoBar";
import EligibilityCheck from "@/components/EligibilityCheck";
import FeeSimulator from "@/components/FeeSimulator";
import VenueTypeTabs from "@/components/VenueTypeTabs";
import FlipCard from "@/components/FlipCard";
import JoviHero from "@/components/JoviHero";
import LoopingVideos from "@/components/LoopingVideos";
import { PREMIUM_ENABLED } from "@/lib/features";

export const metadata: Metadata = {
  title: "Jovial pour les établissements — Visibilité & outils pro",
  description: "Inscris ton établissement sur Jovial : fiche visible sur la carte, événements, réservations payées en ligne et billetterie clé en main.",
  alternates: { canonical: "/etablissements" },
  openGraph: {
    title: "Jovial pour les établissements — Visibilité & outils pro",
    description: "Inscris ton établissement sur Jovial : fiche visible sur la carte, événements, réservations payées en ligne et billetterie clé en main.",
    url: "https://www.getjovial.fr/etablissements",
    siteName: "Jovial",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/hero-bg.jpg", width: 1200, height: 630, alt: "Jovial pour les établissements" }],
  },
};

// Audit 04/12/2026 : « Choisir X » ouvre directement l'inscription avec l'offre déjà choisie
// (avant : retour sur la grille des offres, il fallait la choisir une 2e fois).
function offerSignupHref(offer: "visibilite" | "rayonnement" | "pro") {
  const next = `/establishment/subscription/${offer}?interval=year`;
  return `https://pro.getjovial.fr/establishment/signup?offer=${offer}&interval=year&next=${encodeURIComponent(next)}`;
}

// Audit du site, lot 2 (12/12/2026, C10) : ce qui est commun aux 3 offres est dit une seule
// fois au-dessus de la grille ; chaque carte ne liste plus que ce qu'elle ajoute.
const includedInAll = [
  "Fiche complète (photos, horaires, réseaux sociaux)",
  "Sur la carte et dans les recherches Jovial",
  "Réservations et billetterie : vente, contrôle des billets, remboursements",
  "Bons plans pour remplir tes heures creuses",
  PREMIUM_ENABLED ? "Avantage pour les membres Jovial+ (ta clé pour rester sur la carte)" : "Avantage pour les utilisateurs Jovial (ta clé pour rester sur la carte)",
  "Kit de communication",
];

const plans = [
  {
    name: "Offre Visibilité",
    badge: null,
    tagline: "Présence essentielle",
    price: "290 €",
    period: "HT / an",
    monthly: "ou 29,99 € HT / mois, sans engagement",
    saving: "Tu économises 19 %",
    desc: "Pour être présent sur Jovial, afficher ta fiche et publier jusqu'à 4 événements par an.",
    color: "border-[#EAD2A6]",
    popular: false,
    features: [
      "Le socle commun à toutes les offres (ci-dessus)",
      "3 tags d'activités mis en avant",
      "4 événements par an dans l'agenda Jovial",
    ],
    cta: "Choisir Visibilité",
    ctaHref: offerSignupHref("visibilite"),
    ctaStyle: "border border-[#2B4E93] text-[#2B4E93] hover:bg-[#2B4E93] hover:text-white",
  },
  {
    name: "Offre Rayonnement",
    badge: "Recommandée",
    tagline: "Animation locale",
    price: "490 €",
    period: "HT / an",
    monthly: "ou 49,99 € HT / mois, sans engagement",
    saving: "Tu économises 18 %",
    desc: "Pour animer régulièrement ton établissement, engager ta communauté et gagner en visibilité locale.",
    color: "border-[#EF6731]",
    popular: true,
    features: [
      "Tout ce qui est inclus dans Visibilité",
      "Événements illimités dans l'agenda Jovial",
      "Rappels automatiques J-1 et H-1 (réservations et événements)",
      "Accès et animation du Club Jovial",
      "2 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par an (24 h en tête d'Explore dans ta zone)",
    ],
    cta: "Choisir Rayonnement",
    ctaHref: offerSignupHref("rayonnement"),
    // Audit du site, lot 2 (C11) : orange = offre recommandée (règle de la charte).
    ctaStyle: "btn-orange",
  },
  {
    name: "Offre Pro",
    badge: "Le plus complet",
    tagline: "Pilotage complet",
    price: "790 €",
    period: "HT / an",
    monthly: "ou 79,99 € HT / mois, sans engagement",
    saving: "Tu économises 18 %",
    desc: "Pour piloter ta présence, tes réservations et tes prises de parole avec les outils les plus complets.",
    color: "border-[#5CB6AC]",
    popular: false,
    features: [
      "Tout ce qui est inclus dans Rayonnement",
      "Club Jovial avec administration complète",
      "6 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par mois (24 h en tête d'Explore dans ta zone)",
      "1 notification de proximité ciblée par an (accord utilisateurs)",
      "Statistiques détaillées en temps réel : vues, favoris, réservations, billets et taux de conversion",
    ],
    cta: "Choisir Pro",
    ctaHref: offerSignupHref("pro"),
    ctaStyle: "border border-[#2B4E93] text-[#2B4E93] hover:bg-[#2B4E93] hover:text-white",
  },
];

// Audit du site, lot 3 (14/12/2026) : bande de confiance (faits réels seulement).
const trustItems = [
  { icon: "🏅", title: "-30 % la 1re année pour les 30 premiers lieux", desc: "Offre fondateur en annuel, automatique, sans code. Puis -20 % du 31e au 100e." },
  { icon: "📲", title: "2 applis publiées", desc: "Sur l'App Store et Google Play." },
  { icon: "🎁", title: "0 € jusqu'au 30/06/2027", desc: "Pour toutes les offres. Rien n'est débité avant le 1er juillet." },
  { icon: "🤝", title: "On configure ta fiche avec toi", desc: "Avec un kit de communication pour faire savoir que tu es sur Jovial." },
];

// Audit du site, lot 3 (14/12/2026) : comment ça marche.
const steps = [
  { title: "Crée ton compte", desc: "Choisis ton offre : rien n'est débité avant le 1er juillet 2027, et tu peux en changer d'ici là." },
  { title: "Remplis ta fiche et ton avantage membres", desc: "Photos, horaires, activités, et un petit avantage pour les membres : c'est lui qui te fait apparaître sur la carte. On peut le faire avec toi." },
  { title: "Publie, vends, scanne", desc: "Ton premier événement, tes billets et le scanner intégré à Jovial Pro le jour J. Ton kit (affiche, QR, visuels) est prêt." },
];

// Audit du site, lot 4 (15/12/2026) : « billets protégés », chaque point vérifié dans le code de l'appli
// (paiement direct sur le compte Stripe du lieu, commission et frais pris sur la vente, transfert réglable
// par événement avec nouveau QR, remboursement par le lieu, médiateur CM2C).
const paymentFeatures = [
  {
    icon: QrCode,
    title: "Billet nominatif avec QR",
    desc: "Chaque billet porte un nom et un QR unique, contrôlé à l'entrée avec le scanner de Jovial Pro, par toi ou ton équipe.",
  },
  {
    icon: CreditCard,
    title: "L'argent va sur ton compte",
    desc: "Paiement par Stripe, directement sur ton compte : Jovial ne garde pas tes fonds. Sa commission de 5 % TTC est prélevée à la vente.",
  },
  {
    icon: Receipt,
    title: "Prix affiché = prix payé",
    desc: "Aucun frais ajouté à l'acheteur au moment de payer : la commission et les frais de carte sont pris sur ta vente.",
  },
  {
    icon: RefreshCcw,
    title: "Remboursement en un clic",
    desc: "Un événement annulé, un imprévu ? Tu rembourses depuis ton espace, et les billets sont automatiquement invalidés.",
  },
  {
    icon: ArrowLeftRight,
    title: "Transfert encadré",
    desc: "Le transfert à un ami se fait dans l'appli, si tu l'autorises pour ton événement, avec un nouveau QR. La revente sans l'accord de l'organisateur est interdite (art. 313-6-2 du Code pénal).",
  },
  {
    icon: Scale,
    title: "CGV et médiateur",
    desc: "Un litige avec un acheteur ? Les CGV sont publiques et le médiateur de la consommation (CM2C) est indiqué.",
  },
];

export default function EtablissementsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative jovial-block text-white pt-40 pb-20 px-6 overflow-hidden">
        {/* Audit du site, lot 2 (C17) : cercles flous de 100 à 110 px retirés (calcul lourd sur mobile). */}

        <div className="absolute top-20 right-6 z-10 hidden sm:block xl:hidden">
          <a
            href="https://pro.getjovial.fr/establishment/login"
            className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-5 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
          >
            Se connecter →
          </a>
        </div>

        <div className="max-w-6xl mx-auto relative flex flex-col lg:flex-row items-center gap-10 xl:gap-14">
          <div className="w-full lg:flex-1 text-center lg:text-left">
            {/* Audit du site, lot 5 (C23) : Jovi aussi sur mobile, en petit. */}
            <div className="lg:hidden mb-3"><JoviHero width={120} /></div>
            <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-white/20">
              🏪 Pour les établissements
            </div>
            {/* Audit 04/12/2026 : la gratuité dit tout de suite, avant même les prix. */}
            <div className="mb-6 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 bg-[#FFE8BF] text-[#242D41] text-sm font-bold px-4 py-2 rounded-2xl">
              🎁 Gratuit jusqu&apos;au 30 juin 2027 inclus
              <span className="font-semibold text-[#242D41]/70">· rien n&apos;est débité avant le 1er juillet</span>
            </div>
            {/* Audit du site, lot 3 (14/12/2026, C13) : ce que c'est, combien ça coûte et 2 actions,
                sans citer de région (Jovial est une appli nationale). */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] mb-6">
              Remplis ton lieu avec ceux qui{" "}
              <span className="text-[#8FD9CF]">cherchent quoi faire.</span>
            </h1>
            <p className="text-white/80 text-xl leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Ton lieu apparaît sur la carte Jovial, tu publies tes événements et tu vends tes billets ou tes réservations dans la même appli :{" "}
              <strong className="text-white">5 % TTC par vente payée, 0 € sur les billets gratuits</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://pro.getjovial.fr/establishment/offers"
                className="inline-flex items-center justify-center gap-2 btn-orange font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
              >
                Inscrire mon lieu gratuitement
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 btn-cream font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
              >
                Voir une démo
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap justify-center lg:justify-start gap-x-5 gap-y-2 text-white/85 text-sm font-semibold">
              <li className="inline-flex items-center gap-1.5"><Check size={16} className="text-[#8FD9CF]" aria-hidden="true" /> Sans engagement au mois</li>
              <li className="inline-flex items-center gap-1.5"><Check size={16} className="text-[#8FD9CF]" aria-hidden="true" /> Fiche configurée avec toi</li>
              <li className="inline-flex items-center gap-1.5"><Check size={16} className="text-[#8FD9CF]" aria-hidden="true" /> Paiements par Stripe, versés sur ton compte</li>
            </ul>
            <a href="https://pro.getjovial.fr/establishment/login" className="inline-block mt-5 text-white/80 font-semibold underline underline-offset-4 hover:text-white">
              J&apos;ai déjà un compte
            </a>
          </div>

          {/* Audit du site, lot 3 (14/12/2026, C13, choix 1a d'Esteban) : une vraie capture du back-office,
              sur la fiche de démonstration du Break (recadrée : ni favoris du navigateur, ni bloc-notes).
              Jovi reste présent sur le fond bleu, en plus petit (desktop). À remplacer par la vidéo de 60 s. */}
          <figure className="relative w-full lg:w-[420px] xl:w-[500px] shrink-0">
            <div className="rounded-2xl border-2 border-[#242D41] bg-white shadow-[6px_6px_0_#242D41] overflow-hidden">
              <div className="flex items-center gap-1.5 px-3 py-2 bg-[#FFE8BF] border-b-2 border-[#242D41]" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF6731]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#5CB6AC]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#2B4E93]" />
                <span className="ml-2 text-[11px] font-semibold text-[#242D41]/70">pro.getjovial.fr</span>
              </div>
              <Image
                src="/backoffice-le-break.jpg"
                alt="Tableau de bord Jovial Pro : prochain événement, rappel de contrôle des billets, ventes et réservations à venir"
                width={1062}
                height={460}
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 420px, 100vw"
                priority
                className="w-full h-auto"
              />
            </div>
            <figcaption className="mt-3 text-center lg:text-left text-white/75 text-sm">
              Ton espace Jovial Pro (ici, la fiche de démonstration du Break).
            </figcaption>
            <div className="hidden lg:block absolute -top-28 -right-8">
              <JoviHero width={130} />
            </div>
          </figure>
        </div>
      </section>

      {/* Audit du site, lot 3 (14/12/2026, C13 et C19) : bande de confiance, uniquement des faits
          réels (aucun faux chiffre, aucun faux client). Offre fondateur sans compteur (choix d'Esteban). */}
      <section className="bg-[#FFE8BF] border-y-2 border-[#242D41] px-6 py-8">
        <ul className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustItems.map((t) => (
            <li key={t.title} className="flex items-start gap-3">
              <span className="text-2xl leading-none mt-0.5" aria-hidden="true">{t.icon}</span>
              <span>
                <span className="block font-black text-[#242D41] leading-snug">{t.title}</span>
                <span className="block text-sm text-[#242D41]/75 leading-snug mt-0.5">{t.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* C'est pour qui ? — éligibilité, surfacée tôt pour rassurer */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-6 h-px bg-[#EF6731]" />
            C&apos;est pour qui ?
            <span className="w-6 h-px bg-[#EF6731]" />
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-4 jovial-grad-text leading-tight uppercase">
            Ton lieu a sa place sur Jovial
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Dès que ton lieu accueille du public et propose une activité, une sortie ou un événement, tu as ta place sur Jovial — peu importe sa taille ou son style.
          </p>

          {/* Audit du site, lot 3 (14/12/2026, C13) : un onglet par type de lieu, avec des usages concrets. */}
          <VenueTypeTabs />
          <p className="text-gray-500 text-sm mt-8 mb-10">
            Et aussi : bowling, karaoké, comedy club, salle de concert, théâtre, cinéma, salle de sport, musée, mini-golf, guinguette… Tu es une association ?{" "}
            <a href="/associations" className="text-[#2B4E93] font-semibold hover:underline">Découvre l&apos;offre associations</a>.
          </p>

          <EligibilityCheck />
          <p className="text-[#6B6152] text-sm mt-5">
            Toujours un doute ? <a href="#contact" className="text-[#2B4E93] font-semibold hover:underline">Écris-nous</a>, on te répond rapidement.
          </p>
        </div>
      </section>

      {/* Audit du site, lot 3 (14/12/2026) : comment ça marche, en 3 étapes. */}
      <section className="py-20 px-6 bg-[#FFF3DE]">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-6 h-px bg-[#EF6731]" />
            Comment ça marche
            <span className="w-6 h-px bg-[#EF6731]" />
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-12 jovial-grad-text leading-tight uppercase">
            En ligne en 3 étapes
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-white border-2 border-[#242D41] rounded-2xl p-6 shadow-[4px_4px_0_#242D41]">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EF6731] text-[#242D41] font-black text-lg border-2 border-[#242D41] mb-4" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="font-black text-lg text-[#242D41] mb-2">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bénéfices — Flip cards */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-px bg-[#EF6731]" />
              Pourquoi Jovial ?
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-3 jovial-grad-text leading-tight uppercase">
              Sois là où tes clients te cherchent.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <FlipCard
              icon="📍"
              title="Sur la carte dès ton avantage membres créé"
              desc="Crée ton avantage pour les utilisateurs Jovial (une partie offerte, une réduction…) et ton établissement apparaît sur la carte de ceux qui cherchent quoi faire près de chez eux, sans qu'ils aient à te chercher."
              accent="#2B4E93"
            />
            <FlipCard
              icon="🔔"
              title="Tes fans notifiés en un clic"
              desc="Publie un événement → les utilisateurs qui t'ont mis en favori reçoivent une notification push sur leur téléphone. Pas d'algorithme, pas de pub à payer : tu touches directement ta communauté."
              accent="#2B4E93"
            />
            <FlipCard
              icon="🎯"
              title="Tes activités, trouvées par les bons clients"
              desc="Fléchettes, palet breton, billard, jeux de société… Tes activités ressortent dans la partie Explorer de l'app, là où les utilisateurs choisissent quoi faire."
              accent="#2B4E93"
            />
            <FlipCard
              icon="📅"
              title="Publie et anime tes événements"
              desc="Concerts, tournois, ateliers, lotos… Rappels automatiques J-1 et H-1 envoyés à tes participants pour que personne n'oublie."
              accent="#2B4E93"
              footer="Illimités avec Rayonnement et Pro — 4/an avec Visibilité"
            />
            <FlipCard
              icon="📊"
              title="Pilote tout depuis ton espace Pro"
              desc="Abonnés, réservations, événements, encaissements — un tableau de bord clair pour gérer ta présence Jovial au même endroit."
              accent="#2B4E93"
            />
            <FlipCard
              icon="🤝"
              title="On t'accompagne de A à Z"
              desc="Notre équipe configure ta fiche avec toi, te fournit un kit de communication clé en main et reste disponible pour t'aider à tirer le meilleur de Jovial."
              accent="#2B4E93"
            />
          </div>
        </div>
      </section>

      {/* Paiements & billetterie */}
      <section className="py-20 px-6 bg-[#FFF3DE]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-3 jovial-grad-text leading-tight uppercase">
              Des billets protégés, pour toi et tes clients
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Réservations et billets payés dans l&apos;appli, sans terminal : l&apos;argent arrive sur ton compte, et tes clients savent ce qu&apos;ils paient.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paymentFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="bg-[#FFF7EA] rounded-2xl p-7 border border-[#EAD2A6]">
                  <div className="w-11 h-11 rounded-xl bg-[#D8F0EE] flex items-center justify-center mb-4">
                    <Icon size={22} className="text-[#2F7D73]" />
                  </div>
                  <h3 className="font-bold text-[#242D41] mb-2">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Audit du site, lot 3 (14/12/2026, C16) : simulateur « combien je garde », sans comparatif. */}
          <div id="simulateur" className="mt-16 text-center scroll-mt-24">
            <h3 className="text-3xl sm:text-4xl font-black mb-3 jovial-grad-text leading-tight uppercase">Combien tu gardes sur tes ventes</h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed mb-10">Bouge les curseurs : commission Jovial, frais de carte et abonnement, tout est compté.</p>
            <FeeSimulator />
          </div>
        </div>
      </section>

      {/* Bons plans */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-px bg-[#EF6731]" />
              Nouveau
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-3 jovial-grad-text leading-tight uppercase">
              Remplis tes heures creuses
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Avec les <strong className="text-[#2B4E93]">Bons plans</strong>, tu proposes une offre à prix réduit : l&apos;utilisateur la paie d&apos;avance dans l&apos;app et vient la récupérer chez toi. Tu écoules tes invendus et tu remplis tes creux — <strong className="text-[#2B4E93]">10 % de commission seulement, uniquement quand ça se vend.</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#FFF7EA] rounded-2xl p-7 border border-[#EAD2A6]">
              <div className="w-11 h-11 rounded-xl bg-[#D8F0EE] flex items-center justify-center mb-4">
                <Tag size={22} className="text-[#2F7D73]" />
              </div>
              <h3 className="font-bold text-[#242D41] mb-2">Crée ton bon en 2 minutes</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Un titre, un prix barré, un nombre de bons et une date : ton offre part en ligne et apparaît dans l&apos;app auprès des utilisateurs proches de toi.</p>
            </div>
            <div className="bg-[#FFF7EA] rounded-2xl p-7 border border-[#EAD2A6]">
              <div className="w-11 h-11 rounded-xl bg-[#D8F0EE] flex items-center justify-center mb-4">
                <Percent size={22} className="text-[#2F7D73]" />
              </div>
              <h3 className="font-bold text-[#242D41] mb-2">10 % seulement, à la vente</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Aucun abonnement en plus, aucun frais fixe : tu ne paies une commission que sur les bons réellement vendus. Le reste tombe sur ton compte.</p>
            </div>
            <div className="bg-[#FFF7EA] rounded-2xl p-7 border border-[#EAD2A6]">
              <div className="w-11 h-11 rounded-xl bg-[#D8F0EE] flex items-center justify-center mb-4">
                <QrCode size={22} className="text-[#2F7D73]" />
              </div>
              <h3 className="font-bold text-[#242D41] mb-2">Le client vient avec son QR</h3>
              <p className="text-gray-500 text-sm leading-relaxed">Le bon payé s&apos;affiche avec un QR code dans l&apos;app. Le client passe chez toi, tu valides — simple, sans terminal, sans paperasse.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vidéo interlude */}
      <section className="relative py-32 px-6 overflow-hidden bg-[#2B4E93]">
        <LoopingVideos style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center 60%",
          zIndex: 0,
        }} />
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: "linear-gradient(to bottom, rgba(43,78,147,0.78) 0%, rgba(43,78,147,0.62) 50%, rgba(43,78,147,0.78) 100%)"
        }} />
        <div className="relative z-10 max-w-2xl mx-auto text-center text-white">
          <p className="text-4xl md:text-5xl font-black leading-tight mb-5 uppercase">
            Ils cherchent quoi faire. <span className="text-[#8FD9CF]">Fais-toi trouver.</span>
          </p>
          <p className="text-white/70 text-lg mb-8">
            Rejoins Jovial et sois visible dès aujourd&apos;hui — gratuit jusqu&apos;au 30 juin 2027, sans engagement : rien n&apos;est débité avant le 1er juillet.
          </p>
          <a
            href="https://pro.getjovial.fr/establishment/offers"
            className="inline-flex items-center gap-2 btn-orange font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
          >
            Inscrire mon établissement →
          </a>
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="py-20 px-6 bg-[#FFF3DE] scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-px bg-[#EF6731]" />
              Tarifs
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-2 jovial-grad-text leading-tight uppercase">
              Simple et transparent
            </h2>
            <p className="text-gray-600">Prix HT (TVA 20 % en plus). Mensuel sans engagement, ou à l&apos;année pour économiser.</p>
            <p className="mt-4 inline-block bg-[#FFE8BF] text-[#242D41] font-bold px-4 py-2 rounded-2xl">
              🎁 Toutes les offres sont gratuites jusqu&apos;au 30 juin 2027 inclus : 1er prélèvement le 1er juillet 2027.
            </p>
            <p className="mt-3 text-gray-600 text-sm">
              Billetterie et réservations payées en ligne : 5 % TTC de commission sur les ventes, 0 € sur les billets gratuits (10 % TTC sur les bons plans vendus dans l&apos;app).
            </p>
          </div>

          <div className="mb-10 bg-white border-2 border-[#EAD2A6] rounded-2xl px-6 py-5 max-w-4xl mx-auto">
            <p className="font-bold text-[#242D41] mb-3 text-center">Inclus dans toutes les offres</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
              {includedInAll.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check size={15} className="shrink-0 mt-0.5 text-green-600" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-[#FFF7EA] rounded-2xl border-2 ${plan.color} p-8 flex flex-col ${plan.popular ? "shadow-xl scale-[1.02]" : ""}`}
              >
                {plan.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1 whitespace-nowrap"
                    style={plan.popular ? { backgroundColor: "#EF6731", color: "#242D41" } : { backgroundColor: "#5CB6AC", color: "#fff" }}
                  >
                    {plan.popular ? "★" : "✦"} {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <p className="font-bold text-lg text-[#242D41]">{plan.name}</p>
                  <p className="text-[#6B6152] text-xs font-semibold uppercase tracking-wider mt-0.5">{plan.tagline}</p>
                  <div className="flex items-end gap-1 mt-3">
                    <p className="text-4xl font-black text-[#242D41]">{plan.price}</p>
                    <p className="text-[#6B6152] text-sm mb-1 whitespace-nowrap">{plan.period}</p>
                  </div>
                  <p className="text-[#6B6152] text-xs mt-0.5">{plan.monthly}</p>
                  {plan.saving && (
                    <span className="inline-block mt-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                      {plan.saving}
                    </span>
                  )}
                  <p className="text-gray-500 text-sm mt-3 leading-relaxed">{plan.desc}</p>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((f, i) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        size={15}
                        className={`shrink-0 mt-0.5 ${i === 0 ? "text-[#6B6152]" : "text-green-500"}`}
                      />
                      <span className={`${i === 0 ? "text-[#6B6152]" : "text-gray-700"}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.ctaHref}
                  className={`block text-center font-semibold py-3 rounded-xl transition-colors ${plan.ctaStyle}`}
                >
                  {plan.cta} →
                </a>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-gray-600 max-w-3xl mx-auto">
            <strong className="text-[#242D41]">Offre fondateur :</strong> -30 % sur la 1re année pour les 30 premiers lieux en annuel, -20 % du 31e au 100e. Automatique, sans code.
          </p>
        </div>
      </section>

      {/* Audit du site, lot 4 (15/12/2026) : la preuve humaine, avant d'avoir des clients à citer. */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="shrink-0 w-48 sm:w-56 rounded-3xl border-4 border-[#242D41] shadow-[6px_6px_0_#242D41] overflow-hidden rotate-[-2deg] bg-white">
            <Image src="/esteban-vialette.jpg" alt="Esteban Vialette, fondateur de Jovial" width={800} height={1007} sizes="224px" className="w-full h-auto" />
          </div>
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-3">
              <span className="w-6 h-px bg-[#EF6731]" />
              Qui est derrière Jovial ?
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mb-4 text-[#242D41] leading-tight">Une personne, pas une multinationale</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              « Je m&apos;appelle Esteban. J&apos;adore découvrir de nouveaux lieux, rencontrer du monde et passer du bon temps. J&apos;ai toujours baigné dans le milieu associatif, puis j&apos;ai travaillé dans les partenariats, au Festival Interceltique de Lorient et chez The SeaCleaners. Partout, le même constat : il se passe plein de choses près de chez nous, mais on passe à côté. Il manquait une appli pour ça : j&apos;ai créé Jovial pour que les lieux, les commerces et les associations soient enfin vus par ceux qui cherchent quoi faire. »
            </p>
            <p className="text-gray-600 mb-5">
              Pour les premiers lieux, je m&apos;engage à configurer ta fiche avec toi si tu le souhaites, et à répondre moi-même à tes messages.
            </p>
            <Link href="/a-propos" className="font-bold text-[#2B4E93] underline underline-offset-4 hover:text-[#242D41]">
              Mon parcours →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-white scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-px bg-[#EF6731]" />
              FAQ
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 jovial-grad-text leading-tight uppercase">
              Questions fréquentes
            </h2>
          </div>
          <div className="space-y-4">
            {[
              // Audit du site, lot 4 (15/12/2026) : les objections des gérants en tête de la FAQ.
              {
                q: "Personne n'a encore l'appli, ça sert à quoi ?",
                a: "Jovial démarre : c'est pour ça que tout est gratuit jusqu'au 30 juin 2027. Ton kit (affiche, QR) fait installer l'appli à tes propres clients, qui découvrent ensuite les autres lieux, et inversement. Tu ne risques rien : rien n'est débité avant le 1er juillet 2027."
              },
              {
                q: "J'ai déjà Google et Instagram.",
                a: "Garde-les ! Google et Instagram te montrent surtout à ceux qui te cherchent déjà. Jovial te fait découvrir par ceux qui cherchent quoi faire près d'eux, et leur permet de réserver et payer au même endroit."
              },
              {
                q: "Encore un abonnement ?",
                a: "0 € jusqu'au 30 juin 2027. Ensuite, tu choisis : continuer, changer d'offre ou arrêter. Au mois, c'est sans engagement."
              },
              {
                q: "Qui encaisse l'argent ?",
                a: "Toi, directement sur ton compte Stripe. Jovial prélève sa commission (5 % TTC) à chaque vente et t'envoie chaque mois une facture récapitulative."
              },
              {
                q: "Combien de temps ça me prend ?",
                a: "Ta fiche se remplit une fois (on peut la faire avec toi), puis un événement se publie en quelques minutes, depuis ton téléphone ou ton ordinateur."
              },
              {
                q: "Comment mes clients me trouvent, concrètement ?",
                a: "Quand quelqu'un cherche quoi faire près de chez lui, ta fiche et tes événements apparaissent sur sa carte — sans qu'il ait à te connaître. Et les utilisateurs qui t'ont mis en favori reçoivent une notification à chaque nouvel événement que tu publies."
              },
              {
                q: "Combien je touche sur une réservation ou un billet ?",
                a: "Notre commission n'est que de 5 % TTC. Tu reçois 95 % du montant, moins les frais de carte bancaire (~1,5 % + 0,25 €), versés automatiquement sur ton compte. Les billets gratuits, eux, ne te coûtent rien."
              },
              {
                q: "Et pour les Bons plans ?",
                a: "10 % de commission, uniquement sur les bons réellement vendus (plus les frais de carte). Aucun abonnement ni frais fixe en plus : tu écoules tes invendus et tu remplis tes heures creuses sans prendre de risque."
              },
              {
                q: "Comment être mis en avant ?",
                a: "Les offres Rayonnement et Pro incluent des semaines dans la Sélection Jovial (le carrousel de la page d'accueil) et des Coups de projecteur (24 h en tête d'Explore dans ta zone). Tu peux aussi en acheter à l'unité depuis ton espace, quelle que soit ton offre, quand tu as un gros événement à pousser."
              },
              {
                q: "Puis-je essayer gratuitement ?",
                a: "Oui. Pour toute inscription avant le 28 juin 2027, Jovial Pro est offert jusqu'au 30 juin 2027 inclus ; ensuite, chaque nouvel établissement a 14 jours d'essai gratuit. Tu indiques ton moyen de paiement à l'inscription, mais rien n'est débité avant la fin de la période gratuite : tu configures ta fiche, tu publies tes événements, tu testes tout, tu peux changer d'offre librement, et tu annules quand tu veux."
              },
              {
                q: "C'est quoi l'offre « établissement fondateur » ?",
                a: "Les 100 premiers établissements qui choisissent une offre annuelle d'ici le 30 juin 2027 ont une remise sur leur 1re année : -30 % pour les 30 premiers, -20 % du 31e au 100e. Rien à saisir : la remise s'applique automatiquement à ton 1er paiement annuel, et ton numéro de fondateur s'affiche dans Jovial Pro."
              },
              {
                q: "Quelle est la différence entre les 3 offres ?",
                a: "Visibilité : être présent sur la carte et publier jusqu'à 4 événements par an. Rayonnement : événements illimités, rappels automatiques J-1/H-1, Club Jovial et mise en avant. Pro : tout le reste + boost mensuel, notification de proximité et statistiques détaillées en temps réel."
              },
              {
                q: "Y a-t-il un engagement ?",
                a: "Non. L'abonnement mensuel se résilie quand tu veux ; l'offre à l'année, payée pour un an, revient moins chère. Une résiliation prend effet à la fin de la période déjà payée. Tu peux passer à une offre supérieure à tout moment (au prorata) ; pour descendre d'offre, tu résilies et tu choisis la nouvelle à l'échéance."
              },
              {
                q: "Comment inscrire mon établissement ?",
                a: "Clique sur « Inscrire mon établissement », crée ton compte sur Jovial Pro et configure ta fiche en quelques étapes. Elle apparaît sur la carte dès que tu as créé ton avantage membres."
              },
              {
                q: "Comment fonctionne le Kit de communication ?",
                a: "Dès ton inscription, tu reçois un kit clé en main : affiche à imprimer, visuels pour les réseaux sociaux et QR code qui renvoie vers ta fiche Jovial."
              },
            ].map((item) => (
              <details key={item.q} className="group bg-[#FFF7EA] rounded-2xl">
                <summary className="flex items-center justify-between gap-4 min-h-11 px-6 py-5 cursor-pointer font-semibold text-[#242D41] list-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="text-[#2B4E93] text-xl font-light shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="-mt-2 px-6 pb-5 text-gray-500 text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA contact */}
      <section id="contact" className="py-16 px-6 bg-[#2B4E93] text-white scroll-mt-24">
        {/* Audit du site, lot 4 (15/12/2026) : démo en une étape. Formulaire court OU créneau direct
            (lien vers l'agenda Cal.com, sans script tiers chargé dans la page). */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">On te montre tout en 30 minutes</h2>
            <p className="text-white/75 text-lg max-w-2xl mx-auto">
              En visio ou au téléphone, sur un vrai espace Pro. Gratuit et sans engagement : tu repars avec ta fiche prête si tu veux.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
            <div>
              <p className="font-bold text-lg mb-4 text-center lg:text-left">Être rappelé</p>
              <ProspectForm />
            </div>
            {DEMO_BOOKING_URL && (
              <div className="bg-white/10 border border-white/25 rounded-2xl p-6 text-center">
                <p className="text-3xl mb-2" aria-hidden="true">📅</p>
                <p className="font-bold text-lg mb-2">Ou choisis ton créneau tout de suite</p>
                <p className="text-white/75 text-sm mb-5">L&apos;agenda s&apos;ouvre dans un nouvel onglet : tu réserves en direct, sans formulaire.</p>
                <a href={DEMO_BOOKING_URL} target="_blank" rel="noopener" className="inline-flex items-center justify-center w-full btn-orange font-bold px-6 py-3.5 rounded-2xl">
                  Choisir mon créneau
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      <StickyDemoBar secondary={{ href: "https://pro.getjovial.fr/establishment/offers", label: "Inscrire mon lieu" }} label="Démo 30 min" />
    </>
  );
}

