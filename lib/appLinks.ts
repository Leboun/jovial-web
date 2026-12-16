// Liens stores Jovial — source unique.
// iOS publié le 29/10/2026, Android le 26/11/2026.
export const APP_STORE_URL = "https://apps.apple.com/fr/app/jovial/id6779774685";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.jovial.app";

// Tant que les deux liens sont vides, l'app est considérée « bientôt disponible ».
export const APP_COMING_SOON = !APP_STORE_URL && !PLAY_STORE_URL;
// Disponibilité par store (un store peut sortir avant l'autre).
export const IOS_AVAILABLE = !!APP_STORE_URL;
export const ANDROID_AVAILABLE = !!PLAY_STORE_URL;

// Cible des CTA « Télécharger » : la section téléchargement de l'accueil, qui montre
// les deux boutons (envoyer un utilisateur Android sur l'App Store serait une impasse).
export const DOWNLOAD_HREF = "/#telecharger";

// Démo Jovial Pro (30 min) — lien Cal.com. ⚠️ À remplir quand Cal.com est prêt
// (ex. "https://cal.com/jovial-pro/demo") : la page « Merci » affichera alors le bouton de réservation.
export const DEMO_BOOKING_URL = "https://cal.com/jovial-pro/demo";

// Profil LinkedIn d'Esteban (donné le 16/12/2026), affiché sur /etablissements et /a-propos.
// S'il personnalise l'adresse de son profil, l'ancienne risque de ne plus marcher : la changer ici.
export const FOUNDER_LINKEDIN_URL = "https://www.linkedin.com/in/esteban-vialette-%F0%9F%8C%80-150a32109/";
