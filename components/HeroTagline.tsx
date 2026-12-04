"use client";

import { useEffect, useState } from "react";

const ENDINGS = ["ici.", "sur Jovial."];

export default function HeroTagline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % ENDINGS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white text-center">
      {/* Audit 04/12/2026 : le titre dit ce qu'est Jovial (avant : « Les meilleurs moments commencent… »). */}
      Les sorties près de chez toi, c&apos;est{" "}
      {/* Les deux fins restent dans le DOM (SEO stable) — on n'anime que l'opacité, empilées dans une même cellule grid. */}
      <span className="grid">
        {ENDINGS.map((ending, i) => (
          <span
            key={ending}
            aria-hidden={index === i ? undefined : true}
            className="text-[#5CB6AC] transition-opacity duration-500"
            style={{ gridArea: "1 / 1", opacity: index === i ? 1 : 0 }}
          >
            {ending}
          </span>
        ))}
      </span>
    </h1>
  );
}
