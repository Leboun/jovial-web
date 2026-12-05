import { Check, CreditCard, Percent, QrCode, RefreshCcw, Tag } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import ProspectForm from "@/components/ProspectForm";
import StickyDemoBar from "@/components/StickyDemoBar";
import EligibilityCheck from "@/components/EligibilityCheck";
import FlipCard from "@/components/FlipCard";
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
      "Fiche établissement complète (photos, horaires, réseaux sociaux)",
      "Apparition sur la carte interactive et les recherches Jovial",
      "3 tags d'activités mis en avant",
      "4 événements par an dans l'agenda Jovial",
      "Gestion des réservations sur Jovial Pro",
      "Billetterie d'événements : vente, contrôle des billets et remboursements",
      PREMIUM_ENABLED
        ? "Avantages exclusifs pour les membres Jovial+ (ta clé pour rester visible sur la carte)"
        : "Avantages exclusifs pour les utilisateurs Jovial (ta clé pour rester visible sur la carte)",
      "Kit de communication inclus",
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
    color: "border-[#2B4E93]",
    popular: true,
    features: [
      "Tout ce qui est inclus dans Visibilité",
      "Événements illimités dans l'agenda Jovial",
      "Rappels automatiques J-1 et H-1 (réservations & événements)",
      "Billetterie d'événements : vente, contrôle des billets et remboursements",
      "Accès et animation du Club Jovial",
      "2 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par an (24 h en tête d'Explore dans ta zone)",
      "Kit de communication inclus",
    ],
    cta: "Choisir Rayonnement",
    ctaHref: offerSignupHref("rayonnement"),
    ctaStyle: "bg-[#2B4E93] text-white hover:bg-[#1e3a70]",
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
      "Événements illimités + rappels automatiques J-1 et H-1",
      "Billetterie d'événements : vente, contrôle des billets et remboursements",
      "Club Jovial avec administration complète",
      "6 semaines par an dans la Sélection Jovial (carrousel de la page d'accueil)",
      "1 Coup de projecteur par mois (24 h en tête d'Explore dans ta zone)",
      "1 notification de proximité ciblée par an (accord utilisateurs)",
      "Statistiques détaillées en temps réel : vues, favoris, réservations, billets et taux de conversion",
    ],
    cta: "Choisir Pro",
    ctaHref: offerSignupHref("pro"),
    ctaStyle: "btn-orange",
  },
];

const paymentFeatures = [
  {
    icon: CreditCard,
    title: "Réservations payées en ligne",
    desc: "Tes clients réservent et paient directement dans l'app. Notre commission n'est que de 5 % TTC : tu reçois 95 % du montant moins les frais de carte (~1,5 % + 0,25 €), versés automatiquement sur ton compte.",
  },
  {
    icon: QrCode,
    title: "Billetterie d'événements",
    desc: "Vends tes billets dans l'app : billets nominatifs avec QR code, scanner intégré à Jovial Pro pour contrôler l'entrée — par toi ou ton équipe avec des comptes staff.",
  },
  {
    icon: RefreshCcw,
    title: "Remboursements en un clic",
    desc: "Un événement annulé, un imprévu ? Tu rembourses une commande en un clic depuis ton espace, et les billets sont automatiquement invalidés.",
  },
];

export default function EtablissementsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative jovial-block text-white pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#5CB6AC] rounded-full blur-[110px] opacity-25 -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#2B4E93] rounded-full blur-[100px] opacity-30 translate-y-1/2 -translate-x-1/4" />

        <div className="absolute top-20 right-6 z-10 hidden sm:block xl:hidden">
          <a
            href="https://pro.getjovial.fr/establishment/login"
            className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-5 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
          >
            Se connecter →
          </a>
        </div>

        <div className="max-w-5xl mx-auto relative flex flex-col lg:flex-row items-center gap-10">
          <div className="w-full lg:flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-white/20">
              🏪 Pour les établissements
            </div>
            {/* Audit 04/12/2026 : la gratuité dit tout de suite, avant même les prix. */}
            <div className="mb-6 inline-flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 bg-[#FFE8BF] text-[#242D41] text-sm font-bold px-4 py-2 rounded-2xl">
              🎁 Gratuit jusqu&apos;au 30 juin 2027 inclus
              <span className="font-semibold text-[#242D41]/70">· rien n&apos;est débité avant le 1er juillet</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] mb-6">
              Ton établissement mérite{" "}
              <span className="text-[#8FD9CF]">d&apos;être découvert.</span>
            </h1>
            <p className="text-white/75 text-xl leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Bar, librairie, atelier, salle de jeux, resto ou tiers-lieu : Jovial te met sous les yeux de ceux qui cherchent quoi faire près de chez toi — et leur permet de réserver et payer directement dans l&apos;app.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="https://pro.getjovial.fr/establishment/offers"
                className="inline-flex items-center justify-center gap-2 btn-orange font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
              >
                Inscrire mon établissement
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 btn-cream font-bold px-8 py-4 rounded-2xl transition-colors text-lg"
              >
                Demander une démo
              </a>
            </div>
            <a href="https://pro.getjovial.fr/establishment/login" className="inline-block mt-5 text-white/80 font-semibold underline underline-offset-4 hover:text-white">
              J&apos;ai déjà un compte
            </a>
          </div>

          {/* Mascotte — desktop uniquement. Jovi en autocollant (contour crème) pour ressortir sur le bleu,
              avec halo et léger flottement : remplace le rond beige (retour d'Esteban, 05/12/2026). */}
          <div className="hidden lg:flex relative shrink-0 items-center justify-center w-[340px] h-[380px] xl:w-[380px] xl:h-[420px]">
            <div aria-hidden="true" className="absolute inset-8 rounded-full bg-[#5CB6AC]/45 blur-3xl" />
            <div aria-hidden="true" className="absolute top-10 right-6 w-24 h-24 rounded-full bg-[#EF6731]/30 blur-2xl" />
            <div aria-hidden="true" className="jovi-shadow absolute bottom-4 w-36 h-5 rounded-[50%] bg-black blur-md" />
            <Image
              src="/jovi-sticker.png"
              alt="Jovi, la mascotte Jovial"
              width={1100}
              height={1212}
              sizes="320px"
              priority
              className="jovi-float relative w-[280px] xl:w-[315px] h-auto drop-shadow-[0_22px_28px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>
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

          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {([
              ["🍺", "Bar"], ["🍽️", "Restaurant"], ["☕", "Café"], ["🥂", "Guinguette"],
              ["🎱", "Bar à jeux"], ["🎳", "Bowling"], ["🔐", "Escape game"], ["🎤", "Karaoké"],
              ["😂", "Comedy club"], ["🎸", "Salle de concert"], ["🎭", "Théâtre"], ["🎬", "Cinéma"],
              ["🏛️", "Tiers-lieu"], ["🧗", "Salle de sport"], ["🎨", "Atelier créatif"], ["🍷", "Bar à vin"],
              ["🎢", "Parc de loisirs"], ["🖼️", "Musée"], ["⛳", "Mini-golf"], ["🤝", "Association"],
            ] as [string, string][]).map(([emoji, label]) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 bg-[#FFF7EA] border border-[#EAD2A6] rounded-full px-4 py-2 text-sm font-semibold text-gray-700"
              >
                <span className="text-base leading-none">{emoji}</span> {label}
              </span>
            ))}
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-[#2B4E93] bg-[#2B4E93]/5 border border-[#2B4E93]/15">
              … et bien d&apos;autres
            </span>
          </div>

          <EligibilityCheck />
          <p className="text-gray-400 text-sm mt-5">
            Toujours un doute ? <a href="#contact" className="text-[#2B4E93] font-semibold hover:underline">Écris-nous</a>, on te répond rapidement.
          </p>
        </div>
      </section>

      {/* Bénéfices — Flip cards */}
      <section className="py-20 px-6 bg-[#FFF3DE]">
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
              title="Visible sur la carte dès l'inscription"
              desc="Un utilisateur ouvre Jovial pour trouver quelque chose à faire près de chez lui — ton établissement apparaît sur sa carte, sans qu'il ait à te chercher."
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
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-3 jovial-grad-text leading-tight uppercase">
              Encaisse en ligne, sans terminal
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Réservations et billets payés directement dans l&apos;app, l&apos;argent versé sur ton compte. Paiements sécurisés par Stripe.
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
        </div>
      </section>

      {/* Bons plans */}
      <section className="py-20 px-6 bg-[#FFF3DE]">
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
      <section className="py-20 px-6 bg-[#FFF3DE]">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-[#FFF7EA] rounded-2xl border-2 ${plan.color} p-8 flex flex-col ${plan.popular ? "shadow-xl scale-[1.02]" : ""}`}
              >
                {plan.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1"
                    style={{ backgroundColor: plan.name === "Offre Pro" ? "#5CB6AC" : "#2B4E93" }}
                  >
                    {plan.name === "Offre Pro" ? "✦" : "★"} {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <p className="font-bold text-lg text-[#242D41]">{plan.name}</p>
                  <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mt-0.5">{plan.tagline}</p>
                  <div className="flex items-end gap-1 mt-3">
                    <p className="text-4xl font-black text-[#242D41]">{plan.price}</p>
                    <p className="text-gray-400 text-sm mb-1 whitespace-nowrap">{plan.period}</p>
                  </div>
                  <p className="text-gray-400 text-xs mt-0.5">{plan.monthly}</p>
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
                        className={`shrink-0 mt-0.5 ${i === 0 && plan.name !== "Offre Visibilité" ? "text-gray-400" : "text-green-500"}`}
                      />
                      <span className={`${i === 0 && plan.name !== "Offre Visibilité" ? "text-gray-400" : "text-gray-700"}`}>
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
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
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
                q: "Mon établissement est déjà sur Google et les réseaux, pourquoi Jovial en plus ?",
                a: "Google et Instagram te montrent surtout à ceux qui te cherchent déjà. Jovial te fait découvrir par ceux qui cherchent quoi faire près d'eux, au moment où ils décident de sortir — et te donne réservations et billetterie au même endroit."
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
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Tu veux voir Jovial Pro en vrai ?</h2>
            <p className="text-white/70 text-lg">
              Laisse-nous tes coordonnées : en 30 minutes, on te montre comment Jovial peut remplir ton lieu. Gratuit et sans engagement.
            </p>
          </div>
          <ProspectForm />
        </div>
      </section>
      <StickyDemoBar />
    </>
  );
}

