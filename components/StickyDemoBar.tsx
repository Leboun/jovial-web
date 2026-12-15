"use client";

import { useEffect, useState } from "react";

// BARRE « DEMANDER UNE DÉMO » fixée en bas de l'écran, sur téléphone uniquement (page Établissements).
// Elle apparaît une fois le haut de page dépassé et se cache quand le formulaire (#contact) est visible,
// pour ne jamais le recouvrir.
// Audit du site, lot 4 (15/12/2026) : barre double possible (secondary = inscription, en orange).
export default function StickyDemoBar({
  href = "#contact",
  label = "Demander une démo de 30 min",
  secondary,
}: {
  href?: string;
  label?: string;
  secondary?: { href: string; label: string };
}) {
  const [scrolled, setScrolled] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const target = document.getElementById(href.replace(/^.*#/, ""));
    let obs: IntersectionObserver | null = null;
    if (target && "IntersectionObserver" in window) {
      obs = new IntersectionObserver(([e]) => setFormVisible(e.isIntersecting), { threshold: 0.05 });
      obs.observe(target);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs?.disconnect();
    };
  }, [href]);

  const show = scrolled && !formVisible;

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 bg-white/95 backdrop-blur border-t border-[#EAD2A6] transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`}
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}
      aria-hidden={!show}
    >
      <div className="flex gap-3">
        {secondary && (
          <a
            href={secondary.href}
            tabIndex={show ? 0 : -1}
            className="flex-1 flex items-center justify-center btn-orange font-bold py-3.5 rounded-2xl transition-colors text-center"
          >
            {secondary.label}
          </a>
        )}
        <a
          href={href}
          tabIndex={show ? 0 : -1}
          className={`flex-1 flex items-center justify-center font-bold py-3.5 rounded-2xl transition-colors text-center ${secondary ? "btn-cream" : "btn-orange"}`}
        >
          📅 {label}
        </a>
      </div>
    </div>
  );
}
