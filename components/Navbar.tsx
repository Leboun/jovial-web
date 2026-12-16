"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { DOWNLOAD_HREF } from "@/lib/appLinks";
import { PREMIUM_ENABLED } from "@/lib/features";

// Audit du site, lot 5 (15/12/2026, C25) : deux publics, deux menus, UN bouton principal chacun.
// - Particuliers (accueil, magazine, partages…) : L'appli, Le mag → « Télécharger l'appli ».
// - Pros (établissements, associations, tarifs, billetterie) : → « Inscrire mon lieu », + démo et connexion discrètes.
// Une bascule « Particuliers / Pros » permet de passer de l'un à l'autre.
const PRO_PATHS = ["/etablissements", "/associations", "/tarifs", "/billetterie"];

const PUBLIC_LINKS = [
  { href: "/#concept", label: "L'appli" },
  { href: "/actualites", label: "Le mag" },
  ...(PREMIUM_ENABLED ? [{ href: "/premium", label: "Jovial+" }] : []),
  // 16/12/2026 : « Sécurité » retiré du menu (le mot fait peur) ; la page « Confiance » est dans le pied de page.
];

const PRO_LINKS = [
  { href: "/etablissements", label: "Établissements" },
  { href: "/associations", label: "Associations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/billetterie", label: "Billetterie" },
];

const SIGNUP_HREF = "https://pro.getjovial.fr/establishment/start";
const LOGIN_HREF = "https://pro.getjovial.fr/establishment/login";

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const isPro = PRO_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));
  const links = isPro ? PRO_LINKS : PUBLIC_LINKS;
  const demoHref = pathname.startsWith("/associations") ? "/associations#contact" : "/etablissements#contact";

  const [open, setOpen] = useState(false);
  // Le logo rétrécit légèrement dès qu'on scrolle (en restant centré).
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const toggle = (
    <div className="inline-flex items-center rounded-full border-2 border-[#242D41] bg-white p-0.5 text-xs font-bold" role="group" aria-label="Public">
      <Link
        href="/"
        aria-current={!isPro ? "page" : undefined}
        className={`inline-flex items-center h-9 px-3 rounded-full transition-colors ${!isPro ? "bg-[#2B4E93] text-white" : "text-[#242D41] hover:text-[#2B4E93]"}`}
      >
        Particuliers
      </Link>
      <Link
        href="/etablissements"
        aria-current={isPro ? "page" : undefined}
        className={`inline-flex items-center h-9 px-3 rounded-full transition-colors ${isPro ? "bg-[#2B4E93] text-white" : "text-[#242D41] hover:text-[#2B4E93]"}`}
      >
        Pros &amp; assos
      </Link>
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFE8BF] border-b border-[#EAD2A6]">
      <div className="w-full px-6 h-16 flex items-center justify-between relative">

        {/* Logo — centré et agrandi, chevauchant le bandeau beige et la vidéo */}
        <Link
          href="/"
          className={`absolute left-1/2 -translate-x-1/2 top-0 z-10 block transition-[width] duration-300 ease-out ${
            scrolled ? "w-[175px] md:w-[224px] xl:w-[180px] 2xl:w-[224px]" : "w-[225px] md:w-[288px] xl:w-[210px] 2xl:w-[288px]"
          }`}
        >
          {/* 23/11/2026 : AUCUNE ombre sous le logo (demande explicite). L'ancien filtre CSS
              drop-shadow faisait un carré sombre sur Safari, et une ombre intégrée restait visible. */}
          <Image
            src="/logo-sm.png"
            alt="Jovial"
            width={2144}
            height={1095}
            priority
            sizes="(min-width: 768px) 288px, 225px"
            className="block h-auto w-full"
          />
        </Link>

        {/* Ordinateur — bord gauche : bascule de public + liens du public */}
        <nav className="hidden xl:flex items-center gap-3 2xl:gap-5" aria-label="Menu principal">
          {toggle}
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`inline-flex items-center min-h-11 text-sm transition-colors font-semibold whitespace-nowrap ${
                pathname === l.href ? "text-[#2B4E93] underline underline-offset-4" : "text-[#4A4337] hover:text-[#2B4E93]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Ordinateur — bord droit : une seule action principale par public */}
        <div className="hidden xl:flex items-center gap-3">
          {isPro ? (
            <>
              <a href={LOGIN_HREF} className="inline-flex items-center min-h-11 text-sm font-semibold text-[#4A4337] hover:text-[#2B4E93] whitespace-nowrap">
                Connexion Pro
              </a>
              <Link href={demoHref} className="inline-flex items-center min-h-11 text-sm font-semibold text-[#2B4E93] underline underline-offset-4 whitespace-nowrap">
                Démo 30 min
              </Link>
              <a href={SIGNUP_HREF} className="inline-flex items-center h-11 text-sm font-bold btn-orange px-4 rounded-full transition-colors whitespace-nowrap">
                Inscrire mon lieu ou mon asso
              </a>
            </>
          ) : (
            <a href={DOWNLOAD_HREF} className="inline-flex items-center h-11 text-sm font-bold btn-orange px-5 rounded-full transition-colors whitespace-nowrap">
              Télécharger l&apos;appli
            </a>
          )}
        </div>

        {/* Bouton du menu mobile */}
        <button
          className="xl:hidden -ml-2 w-11 h-11 flex items-center justify-center text-gray-700"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Menu mobile : les deux publics, séparés */}
      {open && (
        <div className="xl:hidden bg-[#FFF7EA] border-t border-[#EAD2A6] px-6 pt-10 pb-6 flex flex-col gap-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6B6152] mt-2 mb-1">Pour sortir</p>
          {PUBLIC_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[#242D41] font-semibold text-base py-2.5" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href={DOWNLOAD_HREF} className="btn-orange text-base font-bold px-5 py-3 rounded-full text-center mt-1" onClick={() => setOpen(false)}>
            Télécharger l&apos;appli
          </a>

          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6B6152] mt-6 mb-1">Pour les pros</p>
          {PRO_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[#242D41] font-semibold text-base py-2.5" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href={SIGNUP_HREF} className="text-[#2B4E93] font-bold text-base border-2 border-[#2B4E93] px-5 py-3 rounded-full text-center mt-1" onClick={() => setOpen(false)}>
            Inscrire mon lieu ou mon asso
          </a>
          <Link href={demoHref} className="text-[#2B4E93] font-semibold text-base py-2.5 text-center underline underline-offset-4" onClick={() => setOpen(false)}>
            Demander une démo de 30 min
          </Link>
          <a href={LOGIN_HREF} className="text-[#4A4337] font-semibold text-base py-2.5 text-center" onClick={() => setOpen(false)}>
            Connexion Pro
          </a>
        </div>
      )}
    </header>
  );
}
