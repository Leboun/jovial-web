import type { Metadata } from "next";
import Link from "next/link";
import SimplePageHero from "@/components/SimplePageHero";

// Audit du site, lot 8 (15/12/2026) : page de confiance, pour les particuliers comme pour les pros.
// Rien de promis qui ne soit vérifié (code de l'appli, CGU/CGV, règles validées par Esteban).
// 16/12/2026 : « Sécurité » (mot qui fait peur) devient « Confiance », lien en pied de page seulement ;
// l'ancienne adresse /securite redirige ici (next.config.ts).
const TITLE = "Confiance — Jovial";
const DESCRIPTION =
  "Paiements par Stripe, billets nominatifs, lieux inscrits par eux-mêmes, données personnelles protégées, médiateur de la consommation : comment Jovial protège ses utilisateurs et les lieux.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  // Audit du site, lot 8 (C34) : bannière Safari « Ouvrir / Télécharger Jovial » sur iPhone.
  itunes: { appId: "6779774685" },
  description: DESCRIPTION,
  alternates: { canonical: "/confiance" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.getjovial.fr/confiance", siteName: "Jovial", locale: "fr_FR", type: "website" },
};

const items = [
  {
    icon: "💳",
    title: "Des paiements par Stripe",
    desc: "Les paiements passent par Stripe, l'un des leaders mondiaux du paiement en ligne. Jovial ne voit ni ne stocke tes numéros de carte. L'argent va directement au lieu ou à l'association.",
  },
  {
    icon: "🏠",
    title: "Des lieux qui s'inscrivent eux-mêmes",
    desc: "Une fiche n'est créée que par le lieu ou l'association lors de son inscription, ou par l'équipe Jovial : personne ne peut ajouter un lieu à sa place.",
  },
  {
    icon: "🎟️",
    title: "Des billets à ton nom",
    desc: "Chaque billet porte un nom et un QR unique, contrôlé une fois à l'entrée. La revente sans l'accord de l'organisateur est interdite (art. 313-6-2 du Code pénal).",
  },
  {
    icon: "↩️",
    title: "Des règles de remboursement claires",
    desc: "Les conditions d'annulation de chaque événement sont affichées avant l'achat. Si l'organisateur annule, il rembourse les acheteurs.",
  },
  {
    icon: "🔒",
    title: "Tes données personnelles",
    desc: "Pas de publicité dans l'appli, et le site ne dépose aucun cookie de mesure d'audience. Tu peux supprimer ton compte à tout moment.",
  },
  {
    icon: "⚖️",
    title: "Un recours en cas de litige",
    desc: "Les CGU et les CGV sont publiques, et un médiateur de la consommation (CM2C) est indiqué en cas de litige non résolu.",
  },
];

export default function ConfiancePage() {
  return (
    <>
      <SimplePageHero
        badge="🤝 Confiance"
        title="Sortir l'esprit"
        accent="tranquille."
        intro={<p>Comment Jovial protège ceux qui achètent un billet, et ceux qui le vendent.</p>}
      />

      <section className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((f) => (
            <div key={f.title} className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl p-6 shadow-[4px_4px_0_#242D41]">
              <p className="text-3xl mb-3" aria-hidden="true">{f.icon}</p>
              <h2 className="font-black text-lg text-[#242D41] mb-2">{f.title}</h2>
              <p className="text-gray-700 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 px-6 bg-[#FFF3DE]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-4 text-[#242D41]">Pour aller plus loin</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["/confidentialite", "Politique de confidentialité"],
              ["/cgu", "CGU"],
              ["/cgv", "CGV"],
              ["/suppression-compte", "Supprimer mon compte"],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="inline-flex items-center min-h-11 px-4 rounded-full bg-white border-2 border-[#EAD2A6] font-semibold text-[#2B4E93] hover:border-[#2B4E93]">
                {label}
              </Link>
            ))}
          </div>
          <p className="text-[#6B6152] mt-6">
            Un doute, un signalement ? Écris-nous à{" "}
            <a href="mailto:hello@getjovial.fr" className="underline font-semibold text-[#2B4E93]">hello@getjovial.fr</a>.
          </p>
        </div>
      </section>
    </>
  );
}
