import type { Metadata } from "next";

// Audit 04/12/2026 : lien d'invitation privé → jamais indexé par les moteurs de recherche.
export const metadata: Metadata = {
  title: "Invitation à un club Jovial",
  robots: { index: false, follow: false },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
