/** Mockup iPhone — SVG frame sur screenshot (aucun clip CSS sur l'image).
 *  Sorti de la page d'accueil le 16/12/2026 pour servir aussi en haut de la page Établissements. */
export default function PhoneMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* Screenshot — coins arrondis juste sous le châssis (rayon écran 42/368×822 du SVG),
          sinon les coins carrés dépassent du cadre arrondi */}
      <div style={{
        position: "absolute",
        top: "1.3%",
        left: "2.8%",
        right: "2.8%",
        bottom: "1.3%",
        borderRadius: "12% / 5.5%",
        backgroundImage: `url(${src})`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
      }} />
      {/* SVG frame par-dessus — masque les coins, ajoute le châssis */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/iphone-frame.svg"
        alt={alt}
        style={{ width: "100%", display: "block", position: "relative", zIndex: 2 }}
      />
    </div>
  );
}
