interface FlipCardProps {
  icon: string;
  title: string;
  desc: string;
  accent?: string;
  footer?: string;
}

// Carte « avantage » (05/12/2026) : ce n'est plus une carte retournable. Avant, la face avant
// ne montrait qu'une icône et un titre dans une grande carte qui paraissait vide, et le texte
// n'apparaissait qu'au survol (invisible sans souris). Désormais tout est lisible d'un coup
// d'œil, dans une carte compacte au style cartoon de la charte. Nom gardé pour ne pas
// toucher aux pages qui l'utilisent.
export default function FlipCard({ icon, title, desc, accent = "#2B4E93", footer = "Inclus dans toutes les offres" }: FlipCardProps) {
  const bar = accent === "#2B4E93" ? "#EF6731" : accent;
  return (
    <div className="cartoon-card h-full p-5 sm:p-6 flex flex-col gap-3 transition-transform duration-200 hover:-translate-y-1">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-xl bg-[#D8F0EE]" aria-hidden="true">
          {icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-[#242D41] font-extrabold text-lg leading-snug">{title}</h3>
          <div className="w-7 h-1 mt-1.5 rounded-full" style={{ backgroundColor: bar }} />
        </div>
      </div>
      <p className="text-[#4B5563] text-[15px] leading-relaxed">{desc}</p>
      {footer ? (
        <div className="mt-auto pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE8BF] text-[#242D41] text-xs font-bold px-3 py-1.5">
            <span aria-hidden="true">✓</span>
            {footer}
          </span>
        </div>
      ) : null}
    </div>
  );
}
