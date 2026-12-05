"use client";

import { useEffect, useState } from "react";

const ENDINGS = ["ici.", "avec Jovial."];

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
      {/* 05/12/2026 : retour à « Les meilleurs moments commencent… », préféré par Esteban. */}
      Les meilleurs moments commencent{" "}
      {/* Les deux fins restent dans le DOM (SEO stable) — on n'anime que l'opacité, empilées dans une
          même cellule. inline-grid (et non grid) : la fin reste sur la ligne du texte au lieu de
          partir seule sur sa propre ligne. */}
      <span className="inline-grid justify-items-center md:justify-items-start align-top">
        {ENDINGS.map((ending, i) => (
          <span
            key={ending}
            aria-hidden={index === i ? undefined : true}
            className="text-[#5CB6AC] transition-opacity duration-500 whitespace-nowrap"
            style={{ gridArea: "1 / 1", opacity: index === i ? 1 : 0 }}
          >
            {ending}
          </span>
        ))}
      </span>
    </h1>
  );
}
