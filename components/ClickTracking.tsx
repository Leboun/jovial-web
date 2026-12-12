"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Audit du site, lot 2 (12/12/2026, C36) : compter les clics qui comptent, sans cookie
// (Vercel Analytics). Un seul écouteur pour tout le site, d'après l'adresse du lien :
//   • store_click  : App Store, Google Play, /app        (store, page)
//   • signup_click : liens vers pro.getjovial.fr          (cible, offre, page)
//   • demo_click   : boutons « Demander une démo » (#contact) et Cal.com (page)
// L'envoi du formulaire de démo (demo_sent) est compté dans ProspectForm.
// Aucune donnée personnelle : seulement le type de clic et la page.
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!href) return;
      const page = window.location.pathname;
      let url: URL;
      try { url = new URL(href, window.location.href); } catch { return; }

      if (url.hostname === "apps.apple.com") return track("store_click", { store: "ios", page });
      if (url.hostname === "play.google.com") return track("store_click", { store: "android", page });
      if (url.origin === window.location.origin && url.pathname === "/app") return track("store_click", { store: "auto", page });
      if (url.hostname === "pro.getjovial.fr") {
        const cible = url.pathname.split("/").filter(Boolean).slice(-1)[0] ?? "accueil";
        if (cible === "login") return;
        return track("signup_click", { cible, offre: url.searchParams.get("offer") ?? "aucune", page });
      }
      if (url.hostname === "cal.com") return track("demo_click", { page, type: "agenda" });
      if (url.origin === window.location.origin && url.hash === "#contact") return track("demo_click", { page, type: "formulaire" });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
