import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { shareExists, shareMetadata } from "@/lib/sharePreview";

// Aperçu de partage (WhatsApp, Insta, Messenger…) généré côté serveur : audit nov. 2026.
export async function generateMetadata({ params }: { params: Promise<{ venueId: string }> }): Promise<Metadata> {
  const { venueId } = await params;
  return shareMetadata("venue", venueId, "v");
}

// Lot 1 de l'audit du site (C4) : lieu inexistant → vraie 404.
export default async function ShareLayout({ children, params }: { children: React.ReactNode; params: Promise<{ venueId: string }> }) {
  const { venueId } = await params;
  if (!(await shareExists("venue", venueId))) notFound();
  return children;
}
