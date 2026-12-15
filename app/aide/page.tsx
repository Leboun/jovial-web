import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";

// Audit du site, lot 8 (15/12/2026) : page Aide. Réponses tirées de la FAQ de l'accueil, des CGV
// (art. 5, 6 et 8) et de l'appli (bouton « Annuler mon billet », onglet « Mes sorties »).
const TITLE = "Aide — Jovial";
const DESCRIPTION =
  "Questions fréquentes sur Jovial : l'appli, les billets (où les trouver, annuler, transférer), ton compte, et les réponses pour les lieux et les associations.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/aide" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/aide", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

type QA = { q: string; a: React.ReactNode };

const groups: { title: string; items: QA[] }[] = [
  {
    title: "L'appli",
    items: [
      { q: "Jovial, c'est gratuit ?", a: "Oui. Tu explores, tu suis tes lieux favoris et tu réserves sans payer l'appli, et sans pub. Tu paies seulement les billets ou les réservations payantes, au prix affiché." },
      { q: "Faut-il créer un compte ?", a: "Non pour explorer. Un compte te sert à réserver, à acheter un billet, à suivre tes lieux favoris et à retrouver tes amis." },
      { q: "C'est disponible dans ma ville ?", a: "Jovial ouvre ville par ville. Dis-nous où tu habites à hello@getjovial.fr : plus une ville est demandée, plus vite on y arrive." },
      { q: "Mon lieu préféré n'est pas sur Jovial ?", a: "Tu peux nous le suggérer depuis l'appli : on l'invite à rejoindre Jovial. C'est lui qui crée sa fiche." },
    ],
  },
  {
    title: "Mes billets et réservations",
    items: [
      { q: "Où est mon billet ?", a: "Dans l'appli, sur la fiche de l'événement. Pour un billet payé, tu le reçois aussi par e-mail. Et tu peux l'ajouter à Apple Wallet ou Google Wallet." },
      { q: "Je peux annuler et être remboursé ?", a: "Ça dépend des règles choisies par l'organisateur, affichées avant l'achat : remboursable jusqu'à 24 h, 48 h ou 7 jours avant le début, ou non remboursable. Dans le délai, appuie sur « Annuler mon billet » : tu es remboursé du montant total, sur la carte utilisée." },
      { q: "L'événement est annulé, que se passe-t-il ?", a: "L'organisateur rembourse les acheteurs, sur le moyen de paiement utilisé." },
      { q: "Je peux donner mon billet à un ami ?", a: "Oui, si l'organisateur autorise le transfert : tu le transfères dans l'appli, et un nouveau QR est créé à son nom. La revente sans l'accord de l'organisateur est interdite." },
      { q: "Un souci avec un événement ?", a: <>Contacte d&apos;abord l&apos;organisateur : c&apos;est lui qui vend le billet et organise l&apos;événement. Sans réponse, écris-nous à <a className="underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>. En dernier recours, un médiateur de la consommation est indiqué dans les <Link className="underline" href="/cgv">CGV</Link>.</> },
    ],
  },
  {
    title: "Mon compte",
    items: [
      { q: "Comment supprimer mon compte ?", a: <>Depuis l&apos;appli, ou en suivant <Link className="underline" href="/suppression-compte">la page de suppression du compte</Link>.</> },
      { q: "Que faites-vous de mes données ?", a: <>Tout est expliqué dans la <Link className="underline" href="/confidentialite">politique de confidentialité</Link>. Pas de pub, et pas de revente de tes données.</> },
    ],
  },
];

export default function AidePage() {
  return (
    <>
      <SimplePageHero badge="🙋 Aide" title="Une question ?" accent="On t'aide." intro={<p>Les réponses aux questions qu&apos;on nous pose le plus.</p>} />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto space-y-12">
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="text-2xl sm:text-3xl font-black mb-5 jovial-grad-text uppercase">{g.title}</h2>
              <div className="space-y-3">
                {g.items.map((item) => (
                  <details key={item.q} className="group bg-[#FFF7EA] rounded-2xl">
                    <summary className="flex items-center justify-between gap-4 min-h-11 px-6 py-5 cursor-pointer font-semibold text-[#242D41] list-none [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="text-[#2B4E93] text-xl font-light shrink-0 group-open:rotate-45 transition-transform">+</span>
                    </summary>
                    <div className="px-6 pb-5 text-gray-700 leading-relaxed">{item.a}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-[#FFE8BF] rounded-2xl p-6">
            <h2 className="text-xl font-black text-[#242D41] mb-3">Tu es un lieu ou une association ?</h2>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#2B4E93]">
              <Link className="underline underline-offset-4" href="/etablissements#faq">Questions des établissements</Link>
              <Link className="underline underline-offset-4" href="/associations#faq">Questions des associations</Link>
              <Link className="underline underline-offset-4" href="/tarifs">Tarifs</Link>
              <Link className="underline underline-offset-4" href="/billetterie">Billetterie</Link>
            </div>
          </div>

          <p className="text-center text-[#6B6152]">
            Pas trouvé ta réponse ? <Link href="/contact" className="underline font-semibold text-[#2B4E93]">Contacte-nous</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
