import { ArrowRight, Check, Heart, MapPin, Receipt, RefreshCcw, Ticket, Users, Wallet } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProspectForm from "@/components/ProspectForm";
import { DEMO_BOOKING_URL } from "@/lib/appLinks";
import StickyDemoBar from "@/components/StickyDemoBar";
import JoviHero from "@/components/JoviHero";
import LoopingVideos from "@/components/LoopingVideos";
import PhoneMockup from "@/components/PhoneMockup";

// Refonte du 16/12/2026 (retours d'Esteban sur l'audit) : une page sobre, qui parle de ce que le lieu
// GAGNE. Pas de commission, de calcul ni de grille de prix ici : les prix vivent sur /tarifs, les
// commissions sur /tarifs et dans la FAQ. Ne jamais promettre de configurer les fiches à la place des lieux.

const DESCRIPTION =
  "Inscris ton lieu sur Jovial : il apparaît sur la carte de ceux qui cherchent quoi faire près de chez eux. Événements, activités à réserver et bons plans. Gratuit jusqu'au 30 juin 2027.";

export const metadata: Metadata = {
  title: "Jovial pour les établissements — Fais-toi découvrir près de chez toi",
  description: DESCRIPTION,
  alternates: { canonical: "/etablissements" },
  openGraph: {
    title: "Jovial pour les établissements — Fais-toi découvrir près de chez toi",
    description: DESCRIPTION,
    url: "https://www.getjovial.fr/etablissements",
    siteName: "Jovial",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/hero-bg.jpg", width: 1200, height: 630, alt: "Jovial pour les établissements" }],
  },
};

const SIGNUP_HREF = "https://pro.getjovial.fr/establishment/offers";

// Lien LinkedIn du fondateur (donné par Esteban le 16/12/2026) : le lien n'apparaît que s'il est renseigné.
// Si Esteban personnalise l'adresse de son profil, l'ancienne cesse de marcher : la changer ici.
const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/esteban-vialette-%F0%9F%8C%80-150a32109/";

// L'offre de lancement, dans l'ordre où elle se vit (règles : mémoire « offre fondateur », CGV du 03/12/2026).
const launchSteps = [
  {
    big: "0 €",
    title: "jusqu'au 30 juin 2027",
    desc: "Toutes les offres, sans engagement : rien n'est prélevé avant le 1er juillet 2027.",
  },
  {
    big: "-30 %",
    title: "sur ta 1re année",
    desc: "Pour les 30 premiers lieux qui choisissent l'année, puis -20 % du 31e au 100e. Automatique, sans code.",
  },
  {
    big: "Ensuite",
    title: "au mois ou à l'année",
    desc: "Tu gardes la formule qui te va, selon l'offre que tu choisis.",
  },
];

const gains = [
  {
    icon: MapPin,
    title: "Plus de visibilité",
    desc: "Ton lieu sur la carte de ceux qui cherchent quoi faire près de chez eux, même s'ils ne te connaissent pas encore.",
  },
  {
    icon: Users,
    title: "Plus de clients",
    desc: "Ils découvrent tes événements et tes activités, réservent et paient dans l'appli. Tu sais à l'avance qui vient.",
  },
  {
    icon: Heart,
    title: "Plus d'habitués",
    desc: "Ceux qui aiment ton lieu le mettent en favori : ils sont prévenus à chaque nouvel événement. Pas d'algorithme, pas de pub à payer.",
  },
];

const ways = [
  {
    emoji: "📅",
    title: "Tes événements",
    desc: "Concert, tournoi, quiz, atelier, rencontre d'auteur… Publie-le en quelques minutes : il apparaît sur la carte et dans l'agenda de l'appli. Billets gratuits pour gérer ta jauge, ou payants.",
    examples: ["Concert du jeudi", "Tournoi de fléchettes", "Rencontre d'auteur"],
  },
  {
    emoji: "🎯",
    title: "Tes activités à réserver",
    desc: "Une partie d'escape game, une piste de bowling, un créneau de karaoké, un cours de poterie… Tes clients réservent et paient dans l'appli, sans passer par le téléphone.",
    examples: ["Escape game", "Bowling", "Atelier poterie"],
  },
];

// Exemples repris des modèles de bons plans proposés aux lieux dans Jovial Pro (services/deals.ts de l'appli).
const dealExamples = [
  { emoji: "🔐", title: "Escape game à 4", price: "70 €", was: "100 €" },
  { emoji: "🎯", title: "1 h de fléchettes pour 2", price: "12 €", was: "20 €" },
  { emoji: "🎤", title: "Box karaoké 1 h, jusqu'à 6", price: "36 €", was: "60 €" },
  { emoji: "🏺", title: "Céramique : 1 pièce à peindre", price: "21 €", was: "30 €" },
];

const ticketing = [
  { icon: Wallet, title: "L'argent arrive sur ton compte", desc: "Les paiements sont versés directement sur ton compte bancaire, par Stripe." },
  { icon: Receipt, title: "Le prix affiché est le prix payé", desc: "Pas de frais ajoutés pour tes clients au moment de payer." },
  { icon: Ticket, title: "Des billets à leur nom", desc: "Tu les contrôles à l'entrée depuis ton téléphone, toi ou ton équipe." },
  { icon: RefreshCcw, title: "Un imprévu ? Tu rembourses en un clic", desc: "Depuis ton espace, et les billets sont annulés automatiquement." },
];

// 6 questions au plus, fermées par défaut ; aucun taux de commission sur cette page (ils sont sur /tarifs).
const faq: { q: string; a: React.ReactNode }[] = [
  {
    q: "Personne n'a encore l'appli, ça sert à quoi ?",
    a: "Jovial démarre : c'est pour ça que tout est gratuit jusqu'au 30 juin 2027. Ton kit (affiche, QR code) fait installer l'appli à tes propres clients, qui découvrent ensuite les autres lieux, et inversement. Tu ne risques rien : rien n'est prélevé avant le 1er juillet 2027.",
  },
  {
    q: "J'ai déjà Google et Instagram.",
    a: "Garde-les ! Google et Instagram te montrent surtout à ceux qui te cherchent déjà. Jovial te fait découvrir par ceux qui cherchent quoi faire près de chez eux, et leur permet de réserver et de payer au même endroit.",
  },
  {
    q: "Comment mes clients me trouvent, concrètement ?",
    a: "Quand quelqu'un cherche quoi faire près de chez lui, ta fiche et tes événements apparaissent sur sa carte, sans qu'il ait à te connaître. Et ceux qui t'ont mis en favori reçoivent une notification à chaque nouvel événement que tu publies.",
  },
  {
    q: "Combien de temps ça me prend ?",
    a: "Ta fiche se remplit une seule fois. Ensuite, un événement ou un bon plan se publie en quelques minutes, depuis ton téléphone ou ton ordinateur.",
  },
  {
    q: "Combien ça coûte ?",
    a: (
      <>
        Rien jusqu&apos;au 30 juin 2027, quelle que soit l&apos;offre. Ensuite, tu choisis ton offre, au mois ou à l&apos;année. Sur les ventes faites dans l&apos;appli, une commission est prélevée ; les billets gratuits ne coûtent rien. Tous les prix sont sur la{" "}
        <Link href="/tarifs" className="font-semibold text-[#2B4E93] underline underline-offset-2">page Tarifs</Link>.
      </>
    ),
  },
  {
    q: "Y a-t-il un engagement ?",
    a: "Pas jusqu'au 30 juin 2027 : tu peux tout arrêter sans rien payer. Ensuite, tu t'engages au mois ou à l'année, selon la formule que tu choisis ; une résiliation prend effet à la fin de la période déjà payée.",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
      <span className="w-6 h-px bg-[#EF6731]" />
      {children}
      <span className="w-6 h-px bg-[#EF6731]" />
    </span>
  );
}

export default function EtablissementsPage() {
  return (
    <>
      {/* 1. Haut de page : une promesse, une phrase, deux boutons, l'appli telle que les clients la voient. */}
      <section className="relative jovial-block text-white pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute top-20 right-6 z-10 hidden sm:block xl:hidden">
          <a
            href="https://pro.getjovial.fr/establishment/login"
            className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-semibold px-5 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-colors"
          >
            Se connecter →
          </a>
        </div>

        <div className="max-w-6xl mx-auto relative flex flex-col lg:flex-row items-center gap-14 xl:gap-20">
          <div className="w-full lg:flex-1 text-center lg:text-left">
            <div className="lg:hidden mb-3"><JoviHero width={120} /></div>
            <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-white/20">
              🏪 Pour les établissements
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.02] mb-6">
              Remplis ton lieu avec ceux qui{" "}
              <span className="text-[#8FD9CF]">cherchent quoi faire.</span>
            </h1>
            <p className="text-white/85 text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              Ton lieu apparaît sur la carte Jovial, sous les yeux des gens du coin qui cherchent une sortie. Ils découvrent tes événements, réservent tes activités et profitent de tes bons plans.
            </p>
            {/* Comparaison du 16/12 (Too Good To Go, Google, Funbooker, Airbnb…) : un seul bouton en haut,
                la démo en simple lien. */}
            <div className="flex flex-col sm:flex-row items-center gap-x-6 gap-y-4 justify-center lg:justify-start">
              <a href={SIGNUP_HREF} className="inline-flex items-center justify-center gap-2 btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
                Inscrire mon lieu gratuitement
              </a>
              <a href="#contact" className="font-semibold text-white underline underline-offset-4 hover:text-[#FFE8BF]">
                ou voir une démo de 30 min
              </a>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-white font-semibold">
              <Check size={18} className="text-[#8FD9CF] shrink-0" aria-hidden="true" />
              Gratuit et sans engagement jusqu&apos;au 30 juin 2027
            </p>
            <div>
              <a href="https://pro.getjovial.fr/establishment/login" className="inline-block mt-3 text-white/70 text-sm font-semibold underline underline-offset-4 hover:text-white">
                J&apos;ai déjà un compte
              </a>
            </div>
          </div>

          {/* L'appli vue par les clients (carte + fiche du lieu), avec la gratuité en gros autocollant. */}
          <figure className="relative w-[260px] sm:w-[290px] shrink-0 mx-auto lg:mx-0">
            <div className="hidden lg:block absolute -top-24 -right-24 z-0">
              <JoviHero width={140} />
            </div>
            <div className="relative z-10 drop-shadow-2xl">
              <PhoneMockup src="/mockup-carte-2026-11.jpg" alt="L'appli Jovial : un lieu sur la carte, avec sa fiche et son prochain événement" />
            </div>
            <div className="absolute z-20 -left-10 sm:-left-16 top-24 rotate-[-8deg]" aria-hidden="true">
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#EF6731] border-[3px] border-[#242D41] shadow-[5px_5px_0_#242D41] flex flex-col items-center justify-center text-center text-[#242D41]">
                <span className="font-display text-6xl sm:text-7xl leading-none">0 €</span>
                <span className="text-[11px] sm:text-xs font-black uppercase leading-tight mt-1">jusqu&apos;au<br />30 juin 2027</span>
              </div>
            </div>
            <figcaption className="mt-5 text-center text-white/75 text-sm">
              Ta fiche, telle que tes clients la voient.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. L'offre de lancement, dans l'ordre : gratuit, puis la remise fondateur, puis au mois ou à l'année.
          id="tarifs" gardé pour les anciens liens vers /etablissements#tarifs. */}
      <section id="tarifs" className="bg-[#FFE8BF] border-y-2 border-[#242D41] px-6 py-12 scroll-mt-24">
        <div className="max-w-5xl mx-auto text-center">
          <Eyebrow>L&apos;offre de lancement</Eyebrow>
          <ol className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 text-center">
            {launchSteps.map((s, i) => (
              <li key={s.title} className="relative">
                {i > 0 && (
                  <ArrowRight
                    size={28}
                    className="hidden md:block absolute top-6 -left-6 -translate-x-1/2 text-[#242D41]/40"
                    aria-hidden="true"
                  />
                )}
                <p className="font-display text-5xl text-[#2B4E93] leading-none">{s.big}</p>
                <p className="font-black text-lg text-[#242D41] mt-2">{s.title}</p>
                <p className="text-[#242D41]/75 mt-1 leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </li>
            ))}
          </ol>
          <Link href="/tarifs" className="inline-block mt-8 font-bold text-[#2B4E93] underline underline-offset-4 hover:text-[#242D41]">
            Voir les offres et leurs prix →
          </Link>
        </div>
      </section>

      {/* 3. Ce que le lieu y gagne. */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <Eyebrow>Pourquoi Jovial ?</Eyebrow>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-14 jovial-grad-text leading-tight uppercase">
            Ce que ton lieu y gagne
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {gains.map((g) => {
              const Icon = g.icon;
              return (
                <div key={g.title}>
                  <div className="w-14 h-14 rounded-2xl bg-[#D8F0EE] flex items-center justify-center mx-auto mb-5">
                    <Icon size={26} className="text-[#2F7D73]" aria-hidden="true" />
                  </div>
                  <h3 className="font-black text-xl text-[#242D41] mb-2">{g.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{g.desc}</p>
                </div>
              );
            })}
          </div>
          <p className="text-gray-500 mt-14 max-w-3xl mx-auto leading-relaxed">
            Bar à jeux, escape game, bowling, karaoké, atelier créatif, salle de concert, librairie, tiers-lieu… Dès que ton lieu accueille du public, il a sa place sur Jovial. Tu es une association ?{" "}
            <Link href="/associations" className="text-[#2B4E93] font-semibold hover:underline">Découvre l&apos;offre associations</Link>.
          </p>
        </div>
      </section>

      {/* 4. Les trois façons de faire venir du monde : événements, activités, bons plans (expliqués avec des exemples). */}
      <section className="py-24 px-6 bg-[#FFF3DE]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Dans l&apos;appli</Eyebrow>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 jovial-grad-text leading-tight uppercase">
              Trois façons de faire venir du monde
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ways.map((w) => (
              <div key={w.title} className="cartoon-card p-8">
                <p className="text-4xl mb-4" aria-hidden="true">{w.emoji}</p>
                <h3 className="font-black text-2xl text-[#242D41] mb-3">{w.title}</h3>
                <p className="text-gray-700 leading-relaxed mb-5">{w.desc}</p>
                <ul className="flex flex-wrap gap-2">
                  {w.examples.map((e) => (
                    <li key={e} className="text-sm font-semibold text-[#2B4E93] bg-[#E8EEF9] px-3 py-1.5 rounded-full">{e}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="cartoon-card cartoon-card-orange p-8 md:p-10 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
              <div>
                <p className="text-4xl mb-4" aria-hidden="true">🏷️</p>
                <h3 className="font-black text-2xl text-[#242D41] mb-3">Tes bons plans, pour remplir les créneaux calmes</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un mardi après-midi trop calme ? Mets en vente quelques places à prix réduit, pour aujourd&apos;hui ou les jours qui viennent. Les gens du coin les voient dans l&apos;appli, les paient d&apos;avance et viennent en profiter.
                </p>
                <p className="text-[#242D41] leading-relaxed bg-[#FFE8BF] rounded-2xl px-5 py-4">
                  <strong>Exemple :</strong> 3 bons « Escape game à 4 » vendus un mardi à 15 h, c&apos;est <strong>210 € de ventes</strong> sur un créneau qui serait resté vide. Et 12 joueurs qui découvrent ton lieu.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dealExamples.map((d) => (
                  <li key={d.title} className="bg-white border-2 border-dashed border-[#EF6731] rounded-2xl p-5">
                    <p className="text-2xl mb-2" aria-hidden="true">{d.emoji}</p>
                    <p className="font-bold text-[#242D41] leading-snug">{d.title}</p>
                    <p className="mt-2">
                      <span className="font-display text-3xl text-[#B9461B]">{d.price}</span>{" "}
                      <span className="text-gray-500 line-through">{d.was}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Billetterie et réservations : rassurer sans parler de commission. */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <Eyebrow>Billets et réservations</Eyebrow>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 mb-4 jovial-grad-text leading-tight uppercase">
              Simple pour toi, clair pour tes clients
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Tes billets et tes réservations se paient dans l&apos;appli, sans terminal ni caisse à gérer.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ticketing.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#D8F0EE] flex items-center justify-center mx-auto mb-4">
                    <Icon size={22} className="text-[#2F7D73]" aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-[#242D41] mb-2">{f.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
          <p className="text-center mt-12">
            <Link href="/billetterie" className="font-bold text-[#2B4E93] underline underline-offset-4 hover:text-[#242D41]">
              Tout savoir sur la billetterie →
            </Link>
          </p>
        </div>
      </section>

      {/* 6. Respiration en vidéo + un seul bouton. */}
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
          <p className="text-white/80 text-lg mb-8">
            Gratuit et sans engagement jusqu&apos;au 30 juin 2027 : rien n&apos;est prélevé avant le 1er juillet.
          </p>
          <a href={SIGNUP_HREF} className="inline-flex items-center gap-2 btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
            Inscrire mon lieu gratuitement →
          </a>
        </div>
      </section>

      {/* 7. FAQ : les objections des gérants, fermées par défaut. */}
      <section id="faq" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-4xl sm:text-5xl font-black mt-2 jovial-grad-text leading-tight uppercase">
              Questions fréquentes
            </h2>
          </div>
          <div className="space-y-4">
            {faq.map((item) => (
              <details key={item.q} className="group bg-[#FFF7EA] rounded-2xl">
                <summary className="flex items-center justify-between gap-4 min-h-11 px-6 py-5 cursor-pointer font-semibold text-[#242D41] list-none [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="text-[#2B4E93] text-xl font-light shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="-mt-2 px-6 pb-5 text-gray-600 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Démo, faite par le fondateur : sa photo (recadrée, visage centré), son nom et sa fonction ici,
          plutôt qu'une section à part (aucune des pages pro comparées le 16/12 ne présente son fondateur ;
          son histoire complète est sur /a-propos). */}
      <section id="contact" className="py-20 px-6 bg-[#2B4E93] text-white scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-12 text-center md:text-left">
            <div className="shrink-0 w-32 sm:w-36 rounded-3xl border-[3px] border-[#242D41] shadow-[5px_5px_0_#242D41] overflow-hidden bg-white">
              <Image
                src="/esteban-vialette-portrait.jpg"
                alt="Esteban Vialette, fondateur de Jovial"
                width={640}
                height={800}
                sizes="144px"
                className="w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-3">Je te montre tout en 30 minutes</h2>
              <p className="text-white/85 text-lg max-w-2xl">
                En visio ou au téléphone, sur un vrai espace Pro, gratuitement. C&apos;est moi qui te présente Jovial et qui réponds à tes messages.
              </p>
              <p className="mt-4 text-white/75">
                <strong className="text-white">Esteban Vialette</strong>, fondateur de Jovial ·{" "}
                <Link href="/a-propos" className="font-semibold text-white underline underline-offset-4 hover:text-[#FFE8BF]">Mon parcours</Link>
                {FOUNDER_LINKEDIN_URL && (
                  <>
                    {" "}·{" "}
                    <a href={FOUNDER_LINKEDIN_URL} target="_blank" rel="noopener" className="font-semibold text-white underline underline-offset-4 hover:text-[#FFE8BF]">LinkedIn</a>
                  </>
                )}
              </p>
            </div>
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
      <StickyDemoBar secondary={{ href: SIGNUP_HREF, label: "Inscrire mon lieu" }} label="Démo 30 min" />
    </>
  );
}
