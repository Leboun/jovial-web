"use client";

import { useRef, useState } from "react";

// Audit du site, lot 3 (14/12/2026, C13) : « Ton lieu, ton usage », un onglet par type de lieu.
// Chaque usage a été vérifié dans le code de l'appli le 14/12/2026 :
// - favoris notifiés à chaque nouvel événement : tous les lieux (trigger jovial_favorite_event_after_insert) ;
// - rappels J-1 / H-1, « Répéter chaque semaine », Club Jovial et événements illimités : Rayonnement et Pro ;
// - transfert de billet : réglage par événement (autorisé par défaut) ;
// - billets gratuits (0 € de commission), scanner, remboursement, bons plans à 10 % TTC : toutes les offres.
const TYPES: { id: string; emoji: string; label: string; uses: { title: string; desc: string }[] }[] = [
  {
    id: "bar",
    emoji: "🎯",
    label: "Bar et bar à jeux",
    uses: [
      { title: "Remplis tes heures creuses", desc: "Un bon plan payé d'avance dans l'appli : ton client vient avec son QR. 10 % TTC seulement s'il se vend." },
      { title: "Tes tournois sans chaises vides", desc: "Billets gratuits avec QR pour gérer la jauge. Avec Rayonnement ou Pro, rappel automatique la veille et 1 h avant." },
      { title: "Tes habitués prévenus", desc: "Ceux qui ont mis ton lieu en favori reçoivent une notification à chaque nouvel événement. Pas d'algorithme, pas de pub à payer." },
    ],
  },
  {
    id: "resto",
    emoji: "🍽️",
    label: "Restaurant",
    uses: [
      { title: "Ta soirée à thème vendue d'avance", desc: "Menu dégustation, brunch concert : billets payés en ligne, l'argent arrive sur ton compte Stripe." },
      { title: "Trouvé par ceux qui cherchent où aller", desc: "Ta fiche (photos, horaires, spécialités) sur la carte, avec ton avantage membres qui te fait apparaître." },
      { title: "Le midi aussi", desc: "Un bon plan sur une formule quand la salle est calme : tu ne paies que s'il se vend." },
    ],
  },
  {
    id: "loisirs",
    emoji: "🔐",
    label: "Escape game et loisirs",
    uses: [
      { title: "Réservations payées en ligne", desc: "Ton activité réservable et payée dans l'appli, sans terminal. Remboursement en un clic si besoin." },
      { title: "Trouvé par ceux qui hésitent", desc: "Ton activité ressort dans Explorer quand quelqu'un cherche quoi faire avec ses amis ou sa famille." },
      { title: "Des habitués qui reviennent", desc: "Avec Rayonnement ou Pro, ton Club Jovial rassemble tes habitués au même endroit." },
    ],
  },
  {
    id: "librairie",
    emoji: "📚",
    label: "Librairie et café",
    uses: [
      { title: "Tes rencontres d'auteurs remplies", desc: "Inscriptions gratuites avec QR, jauge maîtrisée, contrôle à l'entrée depuis ton téléphone." },
      { title: "Ton club de lecture chaque semaine", desc: "Avec Rayonnement ou Pro, publie-le une fois en « Répéter chaque semaine » : chaque date a sa propre jauge." },
      { title: "Simple à tenir", desc: "Un événement se publie depuis ton téléphone ou ton ordinateur, sans compétence technique." },
    ],
  },
  {
    id: "atelier",
    emoji: "🎨",
    label: "Atelier créatif",
    uses: [
      { title: "Tes ateliers vendus d'avance", desc: "Céramique, couture, cuisine : places payées en ligne, plus de chaise vide le samedi." },
      { title: "Tes cours réguliers", desc: "Avec Rayonnement ou Pro, un atelier hebdomadaire se publie une seule fois : chaque date a sa propre jauge." },
      { title: "Un cadeau à offrir", desc: "Les billets sont nominatifs et peuvent être transférés à un ami, si tu l'autorises pour ton événement." },
    ],
  },
  {
    id: "culture",
    emoji: "🏛️",
    label: "Tiers-lieu et culture",
    uses: [
      { title: "Toute ta programmation", desc: "Concerts, ateliers, repair café, marchés : un agenda clair sur la carte (événements illimités avec Rayonnement et Pro)." },
      { title: "Gratuit ou payant, un seul outil", desc: "Billets gratuits pour la jauge, payants pour les concerts : une seule appli et un seul scanner." },
      { title: "Ta communauté prévenue", desc: "Ceux qui suivent ton lieu reçoivent une notification à chaque nouvel événement." },
    ],
  },
];

export default function VenueTypeTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = TYPES[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % TYPES.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + TYPES.length) % TYPES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TYPES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="text-left">
      <div role="tablist" aria-label="Type de lieu" className="flex flex-wrap justify-center gap-2.5 mb-8">
        {TYPES.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold border-2 transition-colors ${
                selected
                  ? "bg-[#2B4E93] text-white border-[#242D41] shadow-[3px_3px_0_#242D41]"
                  : "bg-[#FFF7EA] text-[#242D41] border-[#EAD2A6] hover:border-[#2B4E93]"
              }`}
            >
              <span aria-hidden="true">{t.emoji}</span> {t.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${current.id}`} aria-labelledby={`tab-${current.id}`} className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {current.uses.map((u) => (
          <div key={u.title} className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl p-6 shadow-[4px_4px_0_#242D41]">
            <h3 className="font-black text-lg text-[#242D41] mb-2 leading-snug">{u.title}</h3>
            <p className="text-gray-600 leading-relaxed">{u.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
