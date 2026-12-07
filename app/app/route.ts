import { NextResponse, type NextRequest } from "next/server";

import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/appLinks";

// Lien unique de téléchargement (07/12/2026) : getjovial.fr/app — un seul QR code pour tout le monde.
// iPhone / iPad → App Store ; Android → Play Store ; ordinateur → section téléchargement de l'accueil.
export const dynamic = "force-dynamic";

export function GET(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  let target: string;
  if (/android/i.test(ua)) target = PLAY_STORE_URL;
  else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && /mobile/i.test(ua))) target = APP_STORE_URL;
  else target = new URL("/#telecharger", req.url).toString();
  return NextResponse.redirect(target, 302);
}
