// Page d'atterrissage après un PAIEMENT réussi (Stripe Checkout, ouvert depuis l'app) :
// réservation d'activité OU billet d'événement (?type=ticket&event=<id>).
// Le statut arrive tout seul dans l'app (webhook + synchro au retour) ; le bouton
// « Revenir dans Jovial » ouvre l'app via le deep link jovial:// (fiche événement si billet).
import AppReturn from "@/components/AppReturn";

export const metadata = {
  title: "Paiement terminé — Jovial",
  robots: { index: false, follow: false },
};

export default async function PaiementSucces({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; event?: string }>;
}) {
  const params = await searchParams;
  const isTicket = params?.type === "ticket";
  const eventId = /^\d+$/.test(params?.event ?? "") ? params!.event : null;
  const appLink = isTicket && eventId ? `jovial://event/${eventId}` : "jovial://";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FFF7EA] px-6">
      <AppReturn status="ok" />
      <div className="max-w-md w-full bg-[#FFF7EA] rounded-3xl border border-[#EAD2A6] shadow-sm p-8 text-center">
        <div className="text-5xl mb-4">{isTicket ? "🎟️" : "✅"}</div>
        <h1 className="text-2xl font-black text-[#242D41] mb-3">Paiement terminé</h1>
        {isTicket ? (
          <p className="text-gray-500 leading-relaxed mb-2">
            Ton billet t&apos;attend dans l&apos;application{" "}
            <span className="font-bold text-[#242D41]">Jovial</span>, sur la fiche de
            l&apos;événement — et il arrive aussi par mail.
          </p>
        ) : (
          <p className="text-gray-500 leading-relaxed mb-2">
            Ta réservation est payée et confirmée. Tout est déjà à jour dans
            « Mes sorties » de l&apos;application{" "}
            <span className="font-bold text-[#242D41]">Jovial</span>.
          </p>
        )}
        {/* Audit du site, lot 8 (C31) : cette page s'ouvre pour n'importe qui ; elle ne prouve rien. */}
        <p className="text-sm text-[#242D41] bg-[#FFE8BF] rounded-xl px-4 py-3 mt-3">
          {isTicket ? "Seul le billet avec son QR, dans l'appli, fait foi à l'entrée." : "Seule ta réservation, dans l'appli, fait foi."} Une capture de cette page n&apos;est pas une preuve d&apos;achat.
        </p>
        <a
          href={appLink}
          className="inline-block mt-4 mb-3 w-full rounded-2xl jovial-grad-bg px-6 py-4 text-white font-extrabold text-base"
        >
          Revenir dans Jovial
        </a>
        <p className="text-sm text-[#6B6152]">Bonne sortie ! 🎉</p>
      </div>
    </div>
  );
}
