import Image from "next/image";

// Jovi pour les fonds bleus (05/12/2026, validé par Esteban) : couleurs inversées (anneau extérieur
// beige, anneau intérieur bleu), léger flottement, et autour quelques éléments cartoon de la charte
// (étoile orange, trait beige, croix turquoise, petits traits « ça brille »).
// Tout est positionné en % : le même dessin sert en grand (bandeaux) comme en petit (pages simples).
//   <JoviHero />                → grand, desktop uniquement (bandeaux Établissements / Associations)
//   <JoviHero width={150} />    → taille fixe, visible partout (404, merci, désabonnement…)
export default function JoviHero({ width, className = "" }: { width?: number; className?: string }) {
  const fixed = typeof width === "number";
  return (
    <div
      className={
        fixed
          ? `relative shrink-0 mx-auto ${className}`
          : `hidden lg:block relative shrink-0 w-[340px] xl:w-[380px] ${className}`
      }
      style={{ aspectRatio: "34 / 38", ...(fixed ? { width } : null) }}
    >
      {/* Étoile orange, contour encre */}
      <svg aria-hidden="true" viewBox="0 0 48 48" className="jovi-deco-a absolute" style={{ top: "4%", right: "2%", width: "17%" }}>
        <path d="M24 3 L29.5 17.5 L45 19 L33 29 L37 44 L24 36 L11 44 L15 29 L3 19 L18.5 17.5 Z" fill="#EF6731" stroke="#242D41" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      {/* Trait ondulé beige */}
      <svg aria-hidden="true" viewBox="0 0 90 30" className="jovi-deco-b absolute" style={{ top: "13%", left: "0%", width: "29%" }}>
        <path d="M4 18 C 14 4, 24 4, 32 16 S 52 28, 60 14 S 78 4, 86 14" fill="none" stroke="#FFE8BF" strokeWidth="6" strokeLinecap="round" />
      </svg>
      {/* Croix turquoise */}
      <svg aria-hidden="true" viewBox="0 0 30 30" className="jovi-deco-c absolute" style={{ bottom: "27%", left: "4%", width: "10%" }}>
        <path d="M15 3 V27 M3 15 H27" stroke="#5CB6AC" strokeWidth="6" strokeLinecap="round" />
      </svg>
      {/* Petits traits « ça brille » */}
      <svg aria-hidden="true" viewBox="0 0 40 40" className="jovi-deco-a absolute" style={{ bottom: "24%", right: "4%", width: "11%" }}>
        <path d="M8 30 L16 22 M20 34 L22 24 M30 26 L24 20" stroke="#FFE8BF" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {/* Ombre au sol */}
      <div aria-hidden="true" className="jovi-shadow absolute rounded-[50%] bg-black blur-md" style={{ bottom: "8%", left: "30%", width: "40%", height: "5%" }} />
      <div className="absolute inset-0 flex items-center justify-center" style={{ paddingBottom: "6%" }}>
        <Image
          src="/jovi-inverse.png"
          alt="Jovi, la mascotte Jovial"
          width={1000}
          height={1112}
          sizes={fixed ? `${Math.round((width as number) * 0.8)}px` : "320px"}
          priority
          className="jovi-float relative h-auto drop-shadow-[0_22px_26px_rgba(0,0,0,0.30)]"
          style={{ width: "77%" }}
        />
      </div>
    </div>
  );
}
