"use client";

import { useEffect } from "react";

// Audit complet de l'appli, lot 3 (14/12/2026, C15) : page de fin de paiement ouverte DEPUIS
// l'appli (?app=1). On renvoie tout de suite vers jovial://paiement-retour : la fenêtre de
// paiement de l'appli se ferme et l'appli affiche « C'est réservé ! » (ou « Paiement annulé »).
// Ouverte ailleurs (ordinateur, lien copié), la page reste affichée normalement.
export default function AppReturn({ status }: { status: "ok" | "annule" }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("app") !== "1") return;
    const out = new URLSearchParams({ statut: status });
    for (const key of ["type", "event", "offer"]) {
      const v = params.get(key);
      if (v && /^[a-z0-9_-]{1,40}$/i.test(v)) out.set(key, v);
    }
    window.location.replace(`jovial://paiement-retour?${out.toString()}`);
  }, [status]);
  return null;
}
