import Link from "next/link";
import { APP_STORE_URL, PLAY_STORE_URL, DOWNLOAD_HREF } from "@/lib/appLinks";
import { PREMIUM_ENABLED } from "@/lib/features";

// Audit du site, lot 5 (15/12/2026) : colonnes Sortir / Pros / Jovial / Légal (maquette navigation),
// sans région (Jovial est une appli nationale).
const linkCls = "inline-flex items-center min-h-11 min-w-11 text-[#6B6152] text-sm hover:text-[#2B4E93] transition-colors";
const titleCls = "font-bold text-sm mb-3 text-[#242D41] uppercase tracking-wider";

const columns: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Sortir",
    links: [
      { href: "/#concept", label: "L'appli" },
      { href: "/actualites", label: "Le mag" },
      ...(PREMIUM_ENABLED ? [{ href: "/premium", label: "Jovial+" }] : []),
    ],
  },
  {
    title: "Pros",
    links: [
      { href: "/etablissements", label: "Établissements" },
      { href: "/associations", label: "Associations" },
      { href: "/tarifs", label: "Tarifs" },
      { href: "/billetterie", label: "Billetterie" },
      { href: "/etablissements#contact", label: "Demander une démo" },
      { href: "https://pro.getjovial.fr/establishment/login", label: "Connexion Pro", external: true },
    ],
  },
  {
    title: "Jovial",
    links: [
      { href: "/a-propos", label: "Qui est derrière Jovial ?" },
      { href: "/securite", label: "Sécurité et confiance" },
      { href: "/aide", label: "Aide" },
      { href: "/contact", label: "Contact" },
      { href: "/presse", label: "Presse" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/cgu", label: "CGU" },
      { href: "/cgv", label: "CGV" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/suppression-compte", label: "Supprimer mon compte" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#FFE8BF] text-[#242D41] border-t border-[#EAD2A6]">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-6 gap-10">
        <div className="col-span-2">
          <p className="font-black text-2xl mb-1 jovial-grad-text uppercase tracking-wide">Jovial</p>
          <p className="text-[#6B6152] text-sm leading-relaxed max-w-xs mt-2">
            L&apos;appli des sorties et activités près de chez toi : concerts, ateliers, tournois, bons plans… à réserver en deux clics.
          </p>
          <div className="flex items-center gap-4 mt-4">
            <a href={APP_STORE_URL || DOWNLOAD_HREF} className={linkCls + " font-semibold"}>App Store</a>
            <a href={PLAY_STORE_URL || DOWNLOAD_HREF} className={linkCls + " font-semibold"}>Google Play</a>
          </div>
        </div>

        {columns.map((c) => (
          <div key={c.title}>
            <p className={titleCls}>{c.title}</p>
            <ul>
              {c.links.map((l) => (
                <li key={l.href}>
                  {l.external ? (
                    <a href={l.href} className={linkCls}>{l.label}</a>
                  ) : (
                    <Link href={l.href} className={linkCls}>{l.label}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[#EAD2A6]">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <p className="text-[#6B6152] text-xs">© {new Date().getFullYear()} Jovial. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
