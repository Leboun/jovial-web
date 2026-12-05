import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 bg-[#2B4E93] text-white">
      <Image
        src="/jovi-sticker.png"
        alt="Jovi, la mascotte Jovial"
        width={1100}
        height={1212}
        sizes="200px"
        className="jovi-float w-[170px] md:w-[200px] h-auto mb-8 drop-shadow-[0_20px_26px_rgba(0,0,0,0.35)]"
      />
      <p className="text-[#5CB6AC] font-black text-sm uppercase tracking-[0.2em] mb-3">Erreur 404</p>
      <h1 className="text-4xl md:text-5xl font-black uppercase leading-tight mb-4">
        Cette page s&apos;est perdue en route
      </h1>
      <p className="text-white/70 text-lg max-w-md mb-10">
        Pas de panique — les meilleurs moments t&apos;attendent ailleurs.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="btn-cream font-bold px-7 py-3.5 rounded-2xl transition-colors"
        >
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/actualites"
          className="bg-white/10 text-white font-bold px-7 py-3.5 rounded-2xl hover:bg-white/20 transition-colors border border-white/25"
        >
          Découvrir les actualités
        </Link>
        <Link
          href="/etablissements"
          className="bg-white/10 text-white font-bold px-7 py-3.5 rounded-2xl hover:bg-white/20 transition-colors border border-white/25"
        >
          Espace établissements
        </Link>
      </div>
    </section>
  );
}
