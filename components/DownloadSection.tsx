import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/appLinks";

// Audit 04/12/2026 : liste d'attente Android (Formspree) retirée — l'appli est sur Google Play.
export default function DownloadSection() {
  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="flex flex-row flex-wrap justify-center gap-3 sm:gap-4 items-center">
        <StoreButton url={APP_STORE_URL} store="App Store">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
        </StoreButton>
        <StoreButton url={PLAY_STORE_URL} store="Google Play">
          <path d="M3.18 23.76c.3.17.65.19.96.05l12.87-7.43-2.79-2.79-11.04 10.17zm-1.81-20.6C1.13 3.5 1 3.89 1 4.32v15.36c0 .43.13.82.37 1.15l.06.06 8.6-8.6v-.2L1.43 3.1l-.06.06zM20.33 10.26l-2.79-1.61-3.14 3.14 3.14 3.14 2.8-1.62c.8-.46.8-1.59-.01-2.05zM4.14.25L17.01 7.68l-2.79 2.79L3.18.3C3.49.16 3.85.18 4.14.25z"/>
        </StoreButton>
      </div>

    </div>
  );
}

/** Bouton store : vrai lien quand l'app est publiée, sinon « Bientôt sur » grisé. */
function StoreButton({ url, store, children }: { url: string; store: string; children: React.ReactNode }) {
  const inner = (
    <>
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white shrink-0" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {children}
      </svg>
      <div className="text-left">
        <div className="text-[10px] leading-none opacity-70">{url ? "Télécharger sur" : "Bientôt sur"}</div>
        <div className="text-sm font-semibold leading-tight">{store}</div>
      </div>
    </>
  );
  const cls = "flex items-center gap-3 bg-black text-white px-4 sm:px-5 py-3 rounded-2xl transition-colors";
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:bg-gray-900`}>
      {inner}
    </a>
  ) : (
    <div className={`${cls} opacity-60 cursor-not-allowed`} aria-disabled="true">
      {inner}
    </div>
  );
}
