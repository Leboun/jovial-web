import Image from "next/image";

// Jovi pour les bandeaux bleus (05/12/2026, retour d'Esteban) : version aux couleurs inversées
// (anneau extérieur beige, anneau intérieur bleu) pour qu'il ressorte sur le bleu sans contour
// blanc ni bulle. Autour, quelques éléments cartoon de la charte (étoile orange, trait beige,
// croix turquoise, petit éclair) au lieu de halos ronds. Desktop uniquement.
export default function JoviHero() {
  return (
    <div className="hidden lg:flex relative shrink-0 items-center justify-center w-[340px] h-[380px] xl:w-[380px] xl:h-[420px]">
      {/* Étoile orange, contour encre (style cartoon) */}
      <svg aria-hidden="true" viewBox="0 0 48 48" className="jovi-deco-a absolute top-6 right-4 w-14 h-14 xl:w-16 xl:h-16">
        <path d="M24 3 L29.5 17.5 L45 19 L33 29 L37 44 L24 36 L11 44 L15 29 L3 19 L18.5 17.5 Z" fill="#EF6731" stroke="#242D41" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {/* Trait ondulé beige */}
      <svg aria-hidden="true" viewBox="0 0 90 30" className="jovi-deco-b absolute top-16 left-0 w-24 xl:w-28">
        <path d="M4 18 C 14 4, 24 4, 32 16 S 52 28, 60 14 S 78 4, 86 14" fill="none" stroke="#FFE8BF" strokeWidth="6" strokeLinecap="round" />
      </svg>
      {/* Croix turquoise */}
      <svg aria-hidden="true" viewBox="0 0 30 30" className="jovi-deco-c absolute bottom-24 left-6 w-9 h-9">
        <path d="M15 3 V27 M3 15 H27" stroke="#5CB6AC" strokeWidth="6" strokeLinecap="round" />
      </svg>
      {/* Petits traits « ça brille » orange, en bas à droite */}
      <svg aria-hidden="true" viewBox="0 0 40 40" className="jovi-deco-a absolute bottom-20 right-6 w-10 h-10">
        <path d="M8 30 L16 22 M20 34 L22 24 M30 26 L24 20" stroke="#FFE8BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {/* Ombre au sol */}
      <div aria-hidden="true" className="jovi-shadow absolute bottom-12 xl:bottom-14 w-36 h-5 rounded-[50%] bg-black blur-md" />
      <Image
        src="/jovi-inverse.png"
        alt="Jovi, la mascotte Jovial"
        width={1000}
        height={1112}
        sizes="320px"
        priority
        className="jovi-float relative w-[260px] xl:w-[295px] h-auto drop-shadow-[0_22px_26px_rgba(0,0,0,0.30)]"
      />
    </div>
  );
}
