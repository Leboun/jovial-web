import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, MapPin } from "lucide-react";
import ProspectForm from "@/components/ProspectForm";
import { articles, homeArticles } from "@/lib/articles";

// Audit du site, lot 8 : l'ordre (articles d'actualité d'abord) est recalculé chaque jour.
export const revalidate = 86400;

export const metadata: Metadata = {
  // Audit du site, lot 8 (C34) : bannière Safari « Ouvrir / Télécharger Jovial » sur iPhone.
  itunes: { appId: "6779774685" },
  title: "Le mag Jovial — idées de sorties et bonnes adresses",
  description: "Idées de sorties, bonnes adresses et événements près de chez toi, par l'équipe Jovial.",
};

const categories = [
  { emoji: "📍", label: "Adresses", color: "#2B4E93" },
  { emoji: "🗓️", label: "À venir", color: "#10B981" },
  { emoji: "🎪", label: "Festivals", color: "#F59E0B" },
  { emoji: "🎯", label: "Activités", color: "#EF4444" },
  { emoji: "🏙️", label: "Villes", color: "#5CB6AC" },
];

export default function MagazinePage() {
  // Audit du site, lot 8 : plus d'événement passé à la une ; ceux qui restent d'actualité d'abord.
  const ordered = homeArticles(articles.length);
  const featured = ordered[0];
  const rest = ordered.slice(1);

  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-32 pb-12 px-6 border-b border-[#EAD2A6]">
        <div className="max-w-5xl mx-auto">
          <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <span className="w-6 h-px bg-[#EF6731]" />
            Le mag Jovial
            <span className="w-6 h-px bg-[#EF6731]" />
          </span>
          <h1 className="text-4xl sm:text-5xl font-black mt-2 mb-4 jovial-grad-text leading-tight uppercase">IDÉES DE SORTIES <span className="text-[#EF6731]">ET BONNES ADRESSES.</span></h1>
          <p className="text-gray-600 text-lg max-w-2xl leading-relaxed">
            Où sortir, quoi faire, les lieux qui valent le détour : nos guides pour profiter de ce qui se passe près de chez toi.
          </p>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-8 px-6 bg-white border-b border-[#EAD2A6]">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat.label}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border"
                style={{ borderColor: cat.color + "40", color: cat.color, backgroundColor: cat.color + "10" }}
              >
                {cat.emoji} {cat.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Article à la une */}
      {featured && (
        <section className="py-12 px-6 bg-[#FFF3DE]">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6B6152] mb-5">À la une</p>
            <Link href={`/actualites/${featured.slug}`} className="group block">
              <article className="bg-[#FFF7EA] rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="h-2 w-full" style={{ backgroundColor: featured.tagColor }} />
                <div className="p-8 md:p-12">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full"
                      style={{ backgroundColor: featured.tagColor + "18", color: featured.tagColor }}
                    >
                      {featured.tagEmoji} {featured.tag}
                    </span>
                    {featured.city && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#6B6152]">
                        <MapPin size={11} />
                        {featured.city}
                      </span>
                    )}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#242D41] leading-tight mb-4 group-hover:text-[#2B4E93] transition-colors">
                    {featured.title}
                  </h2>
                  <p className="text-gray-500 text-lg leading-relaxed mb-6 max-w-3xl">{featured.excerpt}</p>
                  <div className="flex items-center gap-5 text-sm text-[#6B6152]">
                    <span className="flex items-center gap-1.5"><Calendar size={13} />{featured.date}</span>
                    <span className="flex items-center gap-1.5"><Clock size={13} />{featured.readTime} de lecture</span>
                    <span className="text-[#2B4E93] font-semibold group-hover:underline">Lire l&apos;article →</span>
                  </div>
                </div>
              </article>
            </Link>
          </div>
        </section>
      )}

      {/* Grille d'articles */}
      <section className="py-12 px-6 bg-[#FFF3DE]">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((a) => (
            <Link key={a.slug} href={`/actualites/${a.slug}`} className="group block">
              <article className="bg-[#FFF7EA] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                <div className="h-1.5 w-full" style={{ backgroundColor: a.tagColor }} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: a.tagColor + "18", color: a.tagColor }}
                    >
                      {a.tagEmoji} {a.tag}
                    </span>
                    {a.city && (
                      <span className="inline-flex items-center gap-1 text-xs text-[#6B6152]">
                        <MapPin size={11} />
                        {a.city}
                      </span>
                    )}
                  </div>
                  <h2 className="font-bold text-[#242D41] text-lg mb-3 leading-snug flex-1 group-hover:text-[#2B4E93] transition-colors">
                    {a.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{a.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="flex items-center gap-1 text-xs text-[#6B6152]">
                      <Clock size={11} />
                      {a.readTime} de lecture
                    </span>
                    <span className="text-[#2B4E93] text-sm font-semibold group-hover:underline">Lire →</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA formulaire de contact */}
      <section className="py-16 px-6 bg-[#2B4E93] text-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-orange-deep text-xs font-bold uppercase tracking-[0.2em] mb-4">
              <span className="w-6 h-px bg-[#EF6731]" />
              Nous contacter
              <span className="w-6 h-px bg-[#EF6731]" />
            </span>
            <p className="text-4xl font-black mb-3 uppercase">Un lieu ou un événement à mettre en avant ?</p>
            <p className="text-white/70 text-lg">
              Tu gères un établissement, organises des événements ou proposes des activités ? Dis-nous tout, on te recontacte.
            </p>
          </div>
          <ProspectForm />
        </div>
      </section>
    </>
  );
}


