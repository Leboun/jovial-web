import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales de vente — Jovial",
  description: "Les conditions générales de vente applicables aux abonnements, à la billetterie et aux offres proposés via Jovial.",
};

export default function CgvPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pb-20 text-[#242D41]" style={{ paddingTop: "11.5rem" }}>
      <h1 className="text-3xl md:text-4xl font-black mb-2">Conditions générales de vente</h1>
      <p className="text-sm text-gray-500 mb-10">Dernière mise à jour : 15 décembre 2026</p>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 1 — Objet et vendeur</h2>
        <p className="text-gray-700 leading-relaxed">
          Les présentes Conditions Générales de Vente (les « CGV ») régissent les ventes et souscriptions
          réalisées via l&apos;application mobile Jovial et les sites getjovial.fr et pro.getjovial.fr (le
          « Service »). Le vendeur est la société <strong>Jovial</strong>, SASU au capital de 1 000 euros,
          immatriculée au RCS de Saint-Brieuc sous le SIREN 109 781 906, siège social 1 rue des Salicornes,
          22120 Yffiniac (France) —{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
        </p>
        <p className="text-gray-700 leading-relaxed">Les CGV s&apos;appliquent à quatre types d&apos;opérations :</p>
        <ul className="list-disc pl-5 text-gray-700 leading-relaxed space-y-1">
          <li><strong>Abonnements professionnels</strong> souscrits par les établissements (B2B) ;</li>
          <li><strong>Offres destinées aux associations</strong> (B2B / sans but lucratif) ;</li>
          <li><strong>Abonnement « Jovial+ »</strong> souscrit par les particuliers (B2C) ;</li>
          <li><strong>Billetterie d&apos;événements et bons plans</strong>, pour lesquels Jovial agit en qualité d&apos;intermédiaire entre un organisateur et un acheteur (voir Article 5).</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Les présentes CGV complètent les{" "}
          <a className="text-[#2B4E93] underline" href="/cgu">conditions générales d&apos;utilisation</a>.
          Le fait de passer commande emporte acceptation pleine et entière des CGV applicables à la date de
          la commande.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 2 — Offres et prix</h2>
        <p className="text-gray-700 leading-relaxed">
          Les prix applicables sont ceux affichés lors de la souscription, dans l&apos;application ou
          l&apos;espace professionnel. Les tarifs ci-dessous sont indiqués à titre indicatif à la date de
          mise à jour des présentes et sont susceptibles d&apos;évoluer.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-300 text-[#242D41]">
                <th className="py-2 pr-4 font-semibold">Offre</th>
                <th className="py-2 pr-4 font-semibold">Bénéficiaire</th>
                <th className="py-2 font-semibold">Tarif indicatif</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 align-top">
              <tr className="border-b border-[#EAD2A6]">
                <td className="py-2 pr-4">Établissement — Visibilité / Rayonnement / Pro</td>
                <td className="py-2 pr-4">Professionnels</td>
                <td className="py-2">
                  290 € / 490 € / 790 € HT par an, ou 29,99 € / 49,99 € / 79,99 € HT par mois. Offert
                  jusqu&apos;au 30 juin 2027 inclus pour toute souscription avant le 28 juin 2027 ; pour
                  les souscriptions suivantes, 14 jours d&apos;essai gratuit
                </td>
              </tr>
              <tr className="border-b border-[#EAD2A6]">
                <td className="py-2 pr-4">Association — Découverte / Active / Rayonnement</td>
                <td className="py-2 pr-4">Associations</td>
                <td className="py-2">0 € / 90 € HT / 190 € HT par an. Active et Rayonnement offertes jusqu&apos;au 30 juin 2027 inclus pour toute souscription avant le 28 juin 2027 ; ensuite, sans période d&apos;essai</td>
              </tr>
              <tr className="border-b border-[#EAD2A6]">
                <td className="py-2 pr-4">Mises en avant à l&apos;unité</td>
                <td className="py-2 pr-4">Établissements</td>
                <td className="py-2">
                  Coup de projecteur : 9,90 € HT (1 jour) ou 24,90 € HT (1 semaine) ; Sélection Jovial :
                  29,90 € HT (1 semaine)
                </td>
              </tr>
              <tr className="border-b border-[#EAD2A6]">
                <td className="py-2 pr-4">Jovial+</td>
                <td className="py-2 pr-4">Particuliers</td>
                <td className="py-2">2,99 € / mois (via l&apos;achat intégré App Store ou Google Play)</td>
              </tr>
              <tr className="border-b border-[#EAD2A6]">
                <td className="py-2 pr-4">Billetterie et réservations payantes</td>
                <td className="py-2 pr-4">Acheteurs / organisateurs</td>
                <td className="py-2">Prix fixé par l&apos;organisateur ; commission Jovial de 5 % TTC du prix payé (4,17 % HT + TVA 20 %)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Bons plans</td>
                <td className="py-2 pr-4">Acheteurs / établissements</td>
                <td className="py-2">Prix réduit fixé par l&apos;établissement ; commission Jovial de 10 % TTC (8,33 % HT + TVA 20 %)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Les prix des offres destinées aux professionnels (établissements, associations, mises en
          avant à l&apos;unité) sont indiqués hors taxes : la TVA au taux en vigueur (20 %) s&apos;y ajoute.
          Les prix destinés aux particuliers (Jovial+, billets, réservations, bons plans) sont indiqués
          toutes taxes comprises. Par exception, les taux de commission perçus par Jovial sur la
          billetterie, les réservations et les bons plans s&apos;entendent toutes taxes comprises. Le montant total dû est rappelé avant la validation de la commande.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Période gratuite.</strong> Elle est réservée à la première souscription d&apos;un
          établissement ou d&apos;une association : un client déjà abonné par le passé paie dès la
          nouvelle souscription. Le moyen de paiement est enregistré à la souscription, mais aucun
          montant n&apos;est prélevé avant la fin de la période gratuite ; l&apos;abonnement se poursuit
          automatiquement à son issue et peut être résilié avant cette date sans frais. Pendant la
          période gratuite, le client peut changer d&apos;offre ou de formule (mensuelle ou annuelle)
          librement, sans frais : le premier prélèvement se fait au tarif de l&apos;offre choisie à la fin
          de la période gratuite.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Offre « établissement fondateur ».</strong> Les 100 premiers établissements qui
          souscrivent une offre annuelle (ou y passent depuis la formule mensuelle) au plus tard le 30
          juin 2027 bénéficient d&apos;une remise sur
          leur première année d&apos;abonnement annuel : 30 % pour les 30 premiers, 20 % du 31e au 100e. Le
          rang est attribué dans l&apos;ordre des souscriptions et la remise s&apos;applique
          automatiquement au premier paiement annuel, sans code à saisir. Elle ne concerne ni les
          formules mensuelles, ni les associations, et n&apos;est pas cumulable avec une autre remise.
          Les années suivantes sont facturées au tarif en vigueur.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 3 — Commande et conclusion du contrat</h2>
        <p className="text-gray-700 leading-relaxed">
          Avant de valider sa commande, le client prend connaissance du détail de l&apos;offre et de son
          prix total, et confirme son acceptation des présentes CGV. La vente est conclue lors de la
          confirmation du paiement (ou, pour les établissements, dès la mise en place de la période
          d&apos;essai). Un récapitulatif lui est communiqué par un moyen durable.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 4 — Paiement</h2>
        <p className="text-gray-700 leading-relaxed">
          Les abonnements professionnels, offres associations, billets et bons plans sont réglés en ligne
          via le prestataire <strong>Stripe</strong> (carte bancaire, prélèvement SEPA). L&apos;abonnement
          <strong> Jovial+</strong> est souscrit et facturé via votre compte App Store (Apple) ou Google
          Play (Google), selon les conditions de la boutique concernée. Jovial ne conserve aucune donnée de
          carte bancaire.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 5 — Billetterie et bons plans : rôle d&apos;intermédiaire (place de marché)</h2>
        <p className="text-gray-700 leading-relaxed">
          Pour la billetterie et les bons plans, Jovial agit en qualité d&apos;<strong>intermédiaire
          technique</strong> entre l&apos;<strong>organisateur</strong> (établissement, association ou
          partenaire), qui est le <strong>vendeur</strong> du billet ou de l&apos;offre et l&apos;organisateur
          de la prestation, et l&apos;<strong>acheteur</strong>. Jovial n&apos;est pas l&apos;organisateur de
          l&apos;événement et n&apos;est pas partie à la prestation.
        </p>
        <ul className="list-disc pl-5 text-gray-700 leading-relaxed space-y-1">
          <li>L&apos;identité de l&apos;organisateur, le prix total et les conditions d&apos;annulation et de transfert choisies par l&apos;organisateur pour l&apos;événement sont communiqués à l&apos;acheteur avant l&apos;achat.</li>
          <li>Le paiement est <strong>encaissé directement par l&apos;organisateur</strong>, sur son propre compte de paiement ouvert auprès de <strong>Stripe</strong> (Stripe Connect). Jovial ne détient à aucun moment les fonds de l&apos;acheteur.</li>
          <li>Jovial perçoit une commission TVA comprise (5 % TTC pour la billetterie et les réservations, soit 4,17 % HT ; 10 % TTC pour les bons plans, soit 8,33 % HT), prélevée automatiquement par Stripe au moment du paiement. Jovial adresse chaque mois à l&apos;organisateur une facture récapitulative de ses commissions. Les frais de traitement du paiement par Stripe sont distincts de la commission et à la charge de l&apos;organisateur.</li>
          <li>En cas de remboursement, l&apos;acheteur est remboursé par l&apos;organisateur via Stripe, sur le moyen de paiement utilisé, et Jovial restitue la part de commission correspondante.</li>
          <li><strong>Crédit Jovial.</strong> Un acheteur peut régler une partie du prix d&apos;un billet, d&apos;une réservation d&apos;activité ou d&apos;un bon plan avec un crédit Jovial, offert par Jovial (notamment dans le cadre du parrainage, ou d&apos;un code promotionnel dont le crédit ne s&apos;utilise que chez les organisateurs choisis par Jovial). L&apos;organisateur perçoit le prix complet : la part réglée par carte lui est versée comme d&apos;habitude via Stripe, et Jovial lui verse la part réglée avec le crédit, depuis son propre compte : le lendemain de l&apos;événement ou du créneau réservé ; pour un bon plan, le lendemain de son utilisation, ou à la fin de sa validité s&apos;il n&apos;a pas été utilisé. La commission de Jovial est calculée sur le prix complet. Lorsque l&apos;achat est réglé entièrement avec le crédit, aucun paiement ne passe par Stripe : Jovial verse à l&apos;organisateur, aux mêmes dates, le prix diminué de sa commission, qui figure sur la facture mensuelle de commission. En cas de remboursement, la part payée par carte est remboursée à l&apos;acheteur sur sa carte et la part payée avec le crédit lui est restituée sur son crédit ; si Jovial avait déjà versé cette part à l&apos;organisateur, il la reprend.</li>
          <li>L&apos;organisateur est seul responsable de la description, de la tenue, de l&apos;accès, de l&apos;annulation et du remboursement de son événement ou de son offre.</li>
          <li>Toute réclamation relative à un événement ou à une offre doit être adressée en priorité à l&apos;organisateur.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Lorsqu&apos;une <strong>réservation</strong> requiert un prépaiement demandé par l&apos;établissement,
          le même modèle d&apos;intermédiaire s&apos;applique (paiement via Stripe, l&apos;établissement
          restant responsable de la prestation). De nombreuses réservations sont toutefois gratuites et ne
          donnent lieu à aucun paiement en ligne.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 6 — Droit de rétractation</h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Jovial+ (consommateurs).</strong> Vous disposez en principe d&apos;un délai de
          rétractation de quatorze (14) jours. S&apos;agissant d&apos;un contenu numérique fourni
          immédiatement, vous demandez expressément son exécution immédiate et renoncez à votre droit de
          rétractation dès le début de celle-ci (art. L.221-28 du code de la consommation). La facturation
          et la rétractation peuvent par ailleurs suivre les règles de la boutique (Apple / Google).
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Billetterie et bons plans (consommateurs).</strong> Les billets et offres portant sur des
          activités de loisirs ou des prestations devant être fournies à une date ou une période
          déterminée ne bénéficient pas du droit de rétractation (art. L.221-28, 12° du code de la
          consommation). Les conditions d&apos;annulation et de remboursement sont celles de
          l&apos;organisateur.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Professionnels (établissements / associations).</strong> Les souscriptions
          professionnelles relèvent d&apos;un régime distinct ; le droit de rétractation des consommateurs
          ne s&apos;y applique pas, sauf cas prévus par la loi.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 7 — Durée, reconduction et résiliation</h2>
        <p className="text-gray-700 leading-relaxed">
          Les abonnements sont souscrits pour la durée indiquée lors de la commande. Sauf indication
          contraire, ils se renouvellent par tacite reconduction pour une durée identique, sauf
          résiliation avant l&apos;échéance. Vous êtes informé de l&apos;échéance et de la faculté de ne pas
          reconduire dans les conditions prévues par la loi.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Offres professionnelles.</strong> La formule mensuelle est sans engagement. La formule
          annuelle est payée pour un an. Dans les deux cas, la résiliation est possible à tout moment :
          elle prend effet à la fin de la période déjà payée (mois ou année), sans remboursement de la
          période entamée. Le passage à une offre supérieure, ou de la formule mensuelle à la formule
          annuelle, est possible à tout moment et facturé au prorata. Le passage à une offre inférieure,
          ou de l&apos;annuel au mensuel, n&apos;est pas possible en cours de période payée : il se fait
          en résiliant, puis en souscrivant la nouvelle offre à l&apos;échéance. Pendant la période
          gratuite, en revanche, tout changement d&apos;offre ou de formule est libre et sans frais.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Fin d&apos;abonnement d&apos;un établissement.</strong> Dès la résiliation (ou
          l&apos;arrêt pour défaut de paiement), l&apos;établissement ne peut plus programmer ni vendre
          d&apos;événement, de billet, de réservation ou de bon plan au-delà d&apos;une date fixée à la fin de
          l&apos;abonnement augmentée de 7 jours ; il en est informé par e-mail, avec la liste de ce qui
          est déjà vendu au-delà de cette date. Pendant ces 7 jours, sa fiche reste visible avec un
          message informant les utilisateurs de son départ, ce qui est déjà vendu reste valable, mais
          aucune nouvelle vente n&apos;est possible. À l&apos;issue de ces 7 jours, la fiche n&apos;apparaît
          plus sur la Plateforme ; les événements, réservations et bons plans prévus après cette date
          sont annulés et les acheteurs remboursés intégralement. Ces remboursements sont à la charge de
          l&apos;établissement, qui a vendu au-delà de la durée de son abonnement : <strong>la commission
          de Jovial reste alors acquise</strong> et n&apos;est pas remboursée. Une association dont
          l&apos;offre payante prend fin repasse sur l&apos;offre gratuite Découverte et reste sur la
          Plateforme.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Le client peut résilier depuis son espace (ou son compte App Store / Google Play pour Jovial+)
          ou en écrivant à hello@getjovial.fr. Pour les abonnements de consommateurs souscrits en ligne, un
          moyen de résiliation simple et accessible est mis à disposition, conformément à la
          réglementation applicable.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 8 — Remboursements et annulations</h2>
        <p className="text-gray-700 leading-relaxed">
          Pour la billetterie et les bons plans, les conditions d&apos;annulation et de remboursement sont
          définies par l&apos;organisateur. Pour chaque événement, l&apos;organisateur choisit si les billets
          sont remboursables (jusqu&apos;à 24 heures, 48 heures ou 7 jours avant le début) ou non
          remboursables, et si le transfert à un ami est autorisé ; ces conditions sont affichées avant
          l&apos;achat. Dans le délai prévu, l&apos;acheteur peut annuler et être remboursé. En cas
          d&apos;annulation par l&apos;organisateur, celui-ci procède au remboursement. Les remboursements
          sont opérés via Stripe, sur le moyen de paiement utilisé.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Frais en cas de remboursement.</strong> Lorsqu&apos;un billet, une place ou une
          réservation est remboursé, l&apos;acheteur récupère la totalité du montant payé et Jovial
          rembourse sa commission à l&apos;organisateur (sauf départ d&apos;un établissement en fin
          d&apos;abonnement, voir l&apos;article 7, où elle reste acquise). En revanche, les frais de traitement du paiement
          prélevés par Stripe lors de l&apos;achat (à titre indicatif, environ 1,5 % + 0,25 € par paiement
          pour une carte européenne standard) ne sont pas restitués par Stripe et restent à la charge de
          l&apos;organisateur. Exemple : pour un billet de 1 € remboursé, l&apos;organisateur supporte
          environ 0,27 € de frais ; pour un billet de 20 €, environ 0,55 €.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Annulations répétées.</strong> Pour un même événement, un acheteur peut annuler des
          billets payants au maximum 3 fois ; une annulation qui porte sur plusieurs billets en une
          seule fois compte pour une. Les billets gratuits n&apos;entrent pas dans ce calcul, et
          l&apos;annulation de tous les billets restants reste toujours possible dans le délai de
          remboursement choisi par l&apos;organisateur. L&apos;organisateur peut bloquer l&apos;accès à sa propre
          billetterie à un acheteur ayant annulé au moins 2 commandes chez lui ; ce blocage est motivé,
          enregistré, réversible, ne concerne que les ventes de cet organisateur et ne peut reposer sur
          aucun motif discriminatoire. Les achats suivis d&apos;annulations en série constituent un
          usage abusif pouvant entraîner un avertissement puis la suspension du compte, conformément
          aux conditions générales d&apos;utilisation.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 9 — Facturation</h2>
        <p className="text-gray-700 leading-relaxed">
          Une facture ou un justificatif est émis pour chaque paiement et mis à disposition du client. Les
          commissions perçues par Jovial sur les ventes d&apos;un organisateur font l&apos;objet d&apos;une
          facture récapitulative mensuelle, acquittée, disponible dans la rubrique « Mes factures » de son
          espace professionnel. Les pièces comptables sont conservées conformément aux obligations
          légales.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 10 — Responsabilité</h2>
        <p className="text-gray-700 leading-relaxed">
          Jovial fournit une plateforme de mise en relation, de souscription et de billetterie. Jovial
          n&apos;est pas responsable de la tenue des événements, des prestations ni des offres des
          organisateurs. Dans les limites permises par la loi, la responsabilité de Jovial est limitée aux
          dommages directs et prévisibles ; aucune stipulation ne vise à écarter la responsabilité de
          Jovial lorsque la loi l&apos;interdit, notamment à l&apos;égard des consommateurs.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 11 — Réclamations et médiation de la consommation</h2>
        <p className="text-gray-700 leading-relaxed">
          Pour toute réclamation, contactez d&apos;abord{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
          Conformément au code de la consommation, le consommateur peut recourir gratuitement au médiateur
          de la consommation dont relève Jovial :
        </p>
        <p className="text-gray-700 leading-relaxed pl-4 border-l-2 border-[#EAD2A6]">
          <strong>CM2C — Centre de la Médiation de la Consommation de Conciliateurs de Justice</strong>
          <br />
          49 rue de Ponthieu, 75008 Paris — Tél. : 01 89 47 00 14 — SIRET : 831 213 871 00021
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Article 12 — Droit applicable et litiges</h2>
        <p className="text-gray-700 leading-relaxed">
          Les présentes CGV sont régies par le droit français. À défaut de résolution amiable, les
          tribunaux compétents sont ceux désignés par les règles de droit applicables, notamment celles
          protectrices du consommateur.
        </p>
      </section>
    </div>
  );
}
