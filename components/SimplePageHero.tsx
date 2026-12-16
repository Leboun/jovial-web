import JoviHero from "@/components/JoviHero";

// Audit du site, lot 8 (15/12/2026) : haut de page commun aux pages simples (Tarifs, Billetterie,
// Confiance). Fond bleu = Jovi inversé (règle de la charte), en petit sur mobile.
export default function SimplePageHero({ badge, title, accent, intro }: { badge: string; title: string; accent?: string; intro: React.ReactNode }) {
  return (
    <section className="relative jovial-block text-white pt-40 pb-16 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center gap-8">
        <div className="lg:hidden"><JoviHero width={110} /></div>
        <div className="w-full lg:flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/15 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border border-white/20">
            {badge}
          </div>
          <h1 className="font-display text-5xl sm:text-6xl leading-[1.02] mb-5">
            {title}
            {accent ? <> <span className="text-[#8FD9CF]">{accent}</span></> : null}
          </h1>
          <div className="text-white/85 text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">{intro}</div>
        </div>
        <div className="hidden lg:block"><JoviHero width={240} /></div>
      </div>
    </section>
  );
}
