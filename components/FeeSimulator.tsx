"use client";

import { useRef, useState } from "react";
import { track } from "@vercel/analytics";

// Audit du site, lot 3 (14/12/2026, C16) : « combien je garde sur mes ventes ».
// Règles réelles de Jovial : commission 5 % TTC sur les billets et réservations payés,
// 0 € sur les billets gratuits, abonnement 0 € jusqu'au 30/06/2027. Les frais de carte
// Stripe sont une estimation (1,5 % + 0,25 € par paiement, carte européenne standard).
// Pas de tableau comparatif avec d'autres billetteries (choix d'Esteban, 14/12).
const COMMISSION = 0.05;
const STRIPE_RATE = 0.015;
const STRIPE_FIXED = 0.25;

const eur = (n: number) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function FeeSimulator() {
  const [price, setPrice] = useState(10);
  const [count, setCount] = useState(40);
  const tracked = useRef(false);

  const sales = price * count;
  const commission = sales * COMMISSION;
  const stripe = price > 0 ? sales * STRIPE_RATE + STRIPE_FIXED * count : 0;
  const kept = sales - commission - stripe;

  // Un seul événement par visite, sans donnée personnelle : le prix arrondi à 5 €.
  const onUse = (p: number) => {
    if (tracked.current) return;
    tracked.current = true;
    track("simulateur_used", { prix: Math.round(p / 5) * 5 });
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
      <div className="bg-[#FFF7EA] border-2 border-[#242D41] rounded-2xl p-6 sm:p-8 shadow-[4px_4px_0_#242D41]">
        <label htmlFor="sim-price" className="flex items-baseline justify-between font-bold text-[#242D41]">
          Prix d&apos;un billet ou d&apos;une réservation
          <span className="text-2xl font-black text-[#2B4E93]">{eur(price).replace(",00", "")}</span>
        </label>
        <input
          id="sim-price"
          type="range"
          min={0}
          max={60}
          step={1}
          value={price}
          onChange={(e) => {
            const v = Number(e.target.value);
            setPrice(v);
            onUse(v);
          }}
          className="w-full mt-3 accent-[#EF6731]"
        />

        <label htmlFor="sim-count" className="flex items-baseline justify-between font-bold text-[#242D41] mt-8">
          Nombre vendus par mois
          <span className="text-2xl font-black text-[#2B4E93]">{count}</span>
        </label>
        <input
          id="sim-count"
          type="range"
          min={0}
          max={300}
          step={5}
          value={count}
          onChange={(e) => {
            setCount(Number(e.target.value));
            onUse(price);
          }}
          className="w-full mt-3 accent-[#EF6731]"
        />

        <p className="text-gray-500 text-sm mt-6 leading-relaxed">
          1 billet = 1 paiement dans ce calcul. Billets gratuits : 0 € de commission, 0 € de frais.
        </p>
      </div>

      <div className="bg-white border-2 border-[#242D41] rounded-2xl p-6 sm:p-8 shadow-[4px_4px_0_#242D41]" aria-live="polite">
        <dl className="space-y-3 text-[#242D41]">
          <div className="flex justify-between gap-4">
            <dt>Ventes encaissées</dt>
            <dd className="font-bold tabular-nums">{eur(sales)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Commission Jovial (5 % TTC)</dt>
            <dd className="font-bold tabular-nums">– {eur(commission)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Frais de carte Stripe (estimés)</dt>
            <dd className="font-bold tabular-nums">– {eur(stripe)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>Abonnement jusqu&apos;au 30/06/2027</dt>
            <dd className="font-bold tabular-nums">0 €</dd>
          </div>
          <div className="flex justify-between gap-4 border-t-2 border-[#242D41] pt-4 mt-4">
            <dt className="text-lg font-black">Tu gardes</dt>
            <dd className="text-3xl font-black text-[#2B4E93] tabular-nums">{eur(kept)}</dd>
          </div>
        </dl>
        <p className="text-gray-500 text-sm mt-5 leading-relaxed">
          Versé automatiquement sur ton compte Stripe. Frais de carte estimés à 1,5 % + 0,25 € par paiement (carte européenne) : le montant exact dépend de la carte utilisée.
        </p>
      </div>
    </div>
  );
}
