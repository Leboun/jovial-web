import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";

// Audit du site, lot 8 (15/12/2026) : page Billetterie. Chaque point a été vérifié dans le code de
// l'appli ou dans les CGV (art. 8) le 15/12/2026 : billets gratuits et payants, plusieurs tarifs,
// jusqu'à 8 places par commande, anti-survente, QR nominatif, Apple/Google Wallet, scanner,
// délai d'annulation choisi par l'organisateur, transfert réglable, remboursement, rappels (Rayonnement et Pro).
const TITLE = "Billetterie Jovial — billets gratuits et payants pour tes événements";
const DESCRIPTION =
  "Vends tes billets ou gère tes inscriptions gratuites dans l'appli Jovial : QR nominatif, scanner à l'entrée, remboursement en un clic, 5 % TTC par billet payant et 0 € sur les billets gratuits.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/billetterie" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/billetterie", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

const organizer = [
  { icon: "🎟️", title: "Gratuit ou payant", desc: "Billets gratuits pour gérer une jauge et des inscriptions, ou payants. Plusieurs tarifs possibles sur un même événement (plein tarif, étudiant…)." },
  { icon: "🧮", title: "Jamais de survente", desc: "La jauge de chaque tarif et la jauge totale sont contrôlées à chaque commande, jusqu'à 8 places par commande." },
  { icon: "📱", title: "Scanner intégré", desc: "Le jour J, tu contrôles les QR à l'entrée avec Jovial Pro, toi ou ton équipe, caméra du téléphone ou saisie du code." },
  { icon: "⏱️", title: "Tes règles d'annulation", desc: "Remboursable jusqu'à 24 h, 48 h ou 7 jours avant, ou non remboursable : c'est toi qui choisis, et c'est affiché avant l'achat." },
  { icon: "↩️", title: "Remboursement en un clic", desc: "Un imprévu ? Tu rembourses depuis ton espace, les billets sont invalidés et Jovial te rend sa commission." },
  { icon: "🔔", title: "Rappels automatiques", desc: "Avec Rayonnement ou Pro, tes participants reçoivent un rappel la veille et 1 h avant." },
];

const buyer = [
  { icon: "🪪", title: "Un billet à ton nom", desc: "Chaque billet porte un nom et un QR unique, dans l'appli et dans Apple Wallet ou Google Wallet." },
  { icon: "💶", title: "Le prix affiché est le prix payé", desc: "Aucun frais ajouté au moment de payer. Paiement sécurisé par Stripe." },
  { icon: "🤝", title: "Transfert à un ami", desc: "Si l'organisateur l'autorise, tu transfères ton billet dans l'appli ; un nouveau QR est créé." },
];

export default function BilletteriePage() {
  return (
    <>
      <SimplePageHero
        badge="🎟️ Billetterie"
        title="Tes billets vendus,"
        accent="ta jauge maîtrisée."
        intro={
          <p>
            Vends tes billets ou gère tes inscriptions gratuites directement dans l&apos;appli où les gens cherchent quoi faire.{" "}
            <strong className="text-white">5 % TTC par billet payant, 0 € sur les billets gratuits.</strong>
          </p>
        }
      />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-8 jovial-grad-text leading-tight uppercase text-center">Pour toi, organisateur</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {organizer.map((f) => (
              <div key={f.title} className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl p-6 shadow-[4px_4px_0_#242D41]">
                <p className="text-3xl mb-3" aria-hidden="true">{f.icon}</p>
                <h3 className="font-black text-lg text-[#242D41] mb-2">{f.title}</h3>
                <p className="text-gray-700 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-[#FFF3DE]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-8 jovial-grad-text leading-tight uppercase text-center">Pour tes participants</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {buyer.map((f) => (
              <div key={f.title} className="bg-white border-2 border-[#EAD2A6] rounded-2xl p-6">
                <p className="text-3xl mb-3" aria-hidden="true">{f.icon}</p>
                <h3 className="font-black text-lg text-[#242D41] mb-2">{f.title}</h3>
                <p className="text-gray-700 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-[#6B6152] text-sm mt-8">
            L&apos;argent est versé directement sur le compte Stripe de l&apos;organisateur. Règles complètes dans les{" "}
            <Link href="/cgv" className="underline">CGV</Link> ; litige : médiateur de la consommation indiqué.
          </p>
        </div>
      </section>

      <section className="py-14 px-6 bg-[#2B4E93] text-white text-center">
        <h2 className="text-3xl font-black mb-3">Prêt pour ton prochain événement ?</h2>
        <p className="text-white/80 mb-6">Gratuit jusqu&apos;au 30 juin 2027, pour les établissements comme pour les associations.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://pro.getjovial.fr/establishment/start" className="inline-flex items-center justify-center btn-orange font-bold px-8 py-4 rounded-2xl text-lg">
            Inscrire mon lieu ou mon asso
          </a>
          <Link href="/tarifs" className="inline-flex items-center justify-center btn-cream font-bold px-8 py-4 rounded-2xl text-lg">
            Voir les tarifs
          </Link>
        </div>
      </section>
    </>
  );
}
