"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const ENDINGS = ["ici.", "avec Jovial."];

export default function HeroTagline() {
  const [index, setIndex] = useState(0);
  // Largeur de chaque fin, en em (mesurée dans le navigateur, puis de nouveau une fois la police chargée).
  const [widthsEm, setWidthsEm] = useState<number[] | null>(null);
  // La fin la plus longue tient-elle sur la ligne de « commencent » ?
  const [sameLine, setSameLine] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % ENDINGS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const measure = useCallback(() => {
    const title = titleRef.current;
    const word = wordRef.current;
    const box = boxRef.current;
    if (!title || !word || !box) return;
    const fontSize = parseFloat(getComputedStyle(title).fontSize);
    const widths = Array.from(box.children, (el) => el.getBoundingClientRect().width / fontSize);
    // Essai avec la fin la plus longue : la case reprend sa largeur naturelle le temps de la mesure.
    const width = box.style.width;
    box.style.transition = "none";
    box.style.width = "auto";
    const w = word.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    const fits = Math.abs(w.top + w.height / 2 - (b.top + b.height / 2)) < fontSize / 2;
    box.style.width = width;
    void box.offsetWidth; // remet la largeur d'avant sans l'animer
    box.style.transition = "";
    setWidthsEm(widths);
    setSameLine(fits);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(measure);
    if ("fonts" in document) document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // 16/12/2026, demande d'Esteban : « commencent ici. » doit être centré comme « commencent avec Jovial. ».
  // Quand les deux fins tiennent sur la ligne de « commencent », la case prend la largeur de la fin
  // affichée : la ligne se recentre en glissant. Sinon (petits écrans), la fin est seule sur sa ligne,
  // centrée dans sa case, et la mise en page ne bouge jamais d'une fin à l'autre.
  const widthEm = sameLine && widthsEm ? widthsEm[index] : null;
  const boxClass =
    widthsEm === null
      ? // Avant la mesure : sur ordinateur (lg), « ici. » est déjà à sa largeur (1,16 em, mesurée le 16/12/2026).
        "justify-items-center lg:justify-items-start lg:w-[1.16em]"
      : widthEm !== null
        ? "justify-items-start transition-[width] duration-500 ease-in-out motion-reduce:transition-none"
        : "justify-items-center";

  return (
    <h1
      ref={titleRef}
      className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white text-center"
    >
      {/* 05/12/2026 : retour à « Les meilleurs moments commencent… », préféré par Esteban. */}
      Les meilleurs moments <span ref={wordRef}>commencent</span>{" "}
      {/* Les deux fins restent dans le DOM (SEO stable) — on n'anime que l'opacité, empilées dans une
          même cellule. inline-grid (et non grid) : la fin reste sur la ligne du texte au lieu de
          partir seule sur sa propre ligne. */}
      <span
        ref={boxRef}
        className={`inline-grid align-top ${boxClass}`}
        style={widthEm !== null ? { width: `${widthEm}em` } : undefined}
      >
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
