// Digital Asset Links Android — sert /.well-known/assetlinks.json
// Permet aux App Links Android : un lien https://www.getjovial.fr/u/..., /join/, /e/, /l/, /v/, /c/, /o/
// ouvre directement l'app Jovial (intentFilters autoVerify dans app.json).
// Empreinte = certificat de la clé de signature d'application (Play Console →
// Signature d'application), inchangée par le transfert vers le compte « Jovial app ».
export const dynamic = "force-static";

const ASSET_LINKS = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: "com.jovial.app",
      sha256_cert_fingerprints: [
        "07:1A:DA:A2:D4:88:E1:1E:BA:BA:E2:AB:52:20:1B:FE:47:9F:7C:51:FE:1C:87:4F:11:C3:FC:78:0E:5F:FE:92",
      ],
    },
  },
];

export function GET() {
  return new Response(JSON.stringify(ASSET_LINKS), {
    status: 200,
    headers: {
      "content-type": "application/json",
      "cache-control": "public, max-age=3600",
    },
  });
}
