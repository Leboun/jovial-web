import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales d'utilisation — Jovial",
  description: "Les conditions générales d'utilisation du service Jovial.",
};

export default function CguPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pb-20 text-[#242D41]" style={{ paddingTop: "11.5rem" }}>
      <h1 className="text-3xl md:text-4xl font-black mb-2">Conditions générales d&apos;utilisation</h1>
      <p className="text-sm text-gray-500 mb-10">Dernière mise à jour : 23 décembre 2026</p>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 1 — Objet</h2>
        <p className="text-gray-700 leading-relaxed">
          Les présentes Conditions Générales d&apos;Utilisation (les « CGU ») définissent les conditions
          dans lesquelles vous pouvez accéder et utiliser l&apos;application mobile Jovial et le site
          getjovial.fr (ensemble, le « Service »), édités par la société Jovial. Toute utilisation du
          Service suppose l&apos;acceptation pleine et entière des présentes CGU. Si vous ne les acceptez
          pas, vous ne devez pas utiliser le Service.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 2 — Éditeur</h2>
        <p className="text-gray-700 leading-relaxed">
          Le Service est édité par la société Jovial, SASU au capital de 1 000 euros, immatriculée au RCS
          de Saint-Brieuc sous le SIREN 109 781 906, siège social 1 rue des Salicornes, 22120 Yffiniac
          (France). Contact :{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
          Les informations complètes figurent dans les{" "}
          <a className="text-[#2B4E93] underline" href="/mentions-legales">mentions légales</a>.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 3 — Définitions</h2>
        <ul className="list-disc pl-5 text-gray-700 leading-relaxed space-y-1">
          <li><strong>Utilisateur :</strong> toute personne qui accède au Service ou y crée un compte.</li>
          <li><strong>Compte :</strong> l&apos;espace personnel créé pour accéder aux fonctionnalités.</li>
          <li><strong>Contenu :</strong> toute information publiée par un Utilisateur (message, photo, vidéo, avis, réaction, sondage, publication…).</li>
          <li><strong>Organisateur :</strong> un établissement, une association, une collectivité ou tout partenaire proposant un lieu, un événement, une activité, une réservation ou une billetterie via le Service.</li>
          <li><strong>Jovial+ :</strong> l&apos;offre d&apos;abonnement payant donnant accès à des fonctionnalités additionnelles.</li>
        </ul>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 4 — Acceptation et modification des CGU</h2>
        <p className="text-gray-700 leading-relaxed">
          Vous acceptez les CGU lors de la création de votre compte et à chaque utilisation du Service.
          Jovial peut les modifier pour tenir compte de l&apos;évolution du Service ou de la
          réglementation. En cas de modification substantielle, vous en êtes informé par un moyen
          approprié. La poursuite de l&apos;utilisation après l&apos;entrée en vigueur des CGU modifiées
          vaut acceptation.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 5 — Accès au Service et compte</h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Âge minimum.</strong> Le Service est réservé aux personnes âgées d&apos;au moins 15 ans.
          Les personnes de moins de 15 ans ne peuvent pas créer de compte. En créant un compte, vous
          déclarez avoir au moins 15 ans. Si Jovial apprend qu&apos;un compte a été créé par une personne
          de moins de 15 ans, ce compte est supprimé.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Création du compte.</strong> Vous pouvez créer un compte via une adresse électronique ou
          un fournisseur d&apos;authentification (Google, Apple). Vous vous engagez à fournir des
          informations exactes, à ne créer qu&apos;un seul compte et à préserver la confidentialité de vos
          identifiants. Vous êtes responsable de toute activité réalisée depuis votre compte. En cas
          d&apos;utilisation non autorisée, prévenez-nous à hello@getjovial.fr.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 6 — Description du Service</h2>
        <p className="text-gray-700 leading-relaxed">
          Jovial permet notamment de découvrir des lieux, événements et activités à proximité,
          d&apos;interagir avec une communauté (amis, clubs, publications, messagerie), d&apos;organiser et
          de rejoindre des sorties, de réserver ou d&apos;acheter des billets, et de souscrire à
          l&apos;offre Jovial+. Le Service est susceptible d&apos;évoluer.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 6 bis — Classement des lieux et des contenus, mises en avant</h2>
        <h3 className="font-semibold">6 bis.1 — Classement par défaut</h3>
        <p className="text-gray-700 leading-relaxed">
          Dans Jovial, les lieux, événements, bons plans et associations sont classés selon la distance
          qui les sépare de l&apos;Utilisateur : les plus proches d&apos;abord. Pour les événements, la date
          sert de second critère. Les catégories d&apos;activités sont présentées dans un ordre fixe, qui met
          en premier les activités les plus pratiquées dans la région de l&apos;Utilisateur. Les filtres
          choisis par l&apos;Utilisateur (rayon, activité, date, ville) s&apos;appliquent à ce classement.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Ce classement ne dépend ni de l&apos;offre souscrite par un établissement ou une association, ni
          d&apos;un paiement. Un établissement abonné n&apos;est pas mieux classé qu&apos;un autre dans les listes
          ordinaires.
        </p>
        <h3 className="font-semibold">6 bis.2 — Suggestions personnalisées</h3>
        <p className="text-gray-700 leading-relaxed">
          La rubrique « Les idées de Jovi » propose des événements choisis selon les centres d&apos;intérêt
          indiqués par l&apos;Utilisateur et sa position. Elle porte la mention « Pour toi » et ne contient
          aucun emplacement payant.
        </p>
        <h3 className="font-semibold">6 bis.3 — Mises en avant sponsorisées</h3>
        <p className="text-gray-700 leading-relaxed">
          Certains emplacements sont réservés aux établissements et associations qui ont souscrit une offre
          payante de Jovial ou acheté une mise en avant :
        </p>
        <ul className="list-disc pl-5 text-gray-700 leading-relaxed space-y-1">
          <li>le « Coup de projecteur », présenté sous le titre « À découvrir aujourd&apos;hui » et sur la carte ;</li>
          <li>la « Sélection Jovial » ;</li>
          <li>les événements « À la une ».</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Ces emplacements sont signalés par la mention « Sponsorisé ». Ils sont attribués selon les
          réservations faites par les établissements et associations, dans la limite d&apos;un nombre de
          places par zone géographique, et uniquement aux Utilisateurs situés à proximité. Le contenu mis en
          avant (lieu, événement, bon plan ou activité) est choisi par l&apos;établissement ou
          l&apos;association. Jovial vérifie qu&apos;il correspond à une offre réelle, publiée sur le Service.
        </p>
        <h3 className="font-semibold">6 bis.4 — Notifications des établissements</h3>
        <p className="text-gray-700 leading-relaxed">
          Un établissement peut, dans le cadre de son offre, envoyer une notification aux Utilisateurs qui
          l&apos;ont mis en favori ou qui ont accepté les notifications de proximité. Chaque Utilisateur peut
          désactiver ces notifications à tout moment dans les réglages de l&apos;application.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 7 — Contenus publiés par les Utilisateurs</h2>
        <p className="text-gray-700 leading-relaxed">
          <strong>Responsabilité.</strong> Vous êtes seul responsable des Contenus que vous publiez et
          garantissez disposer des droits nécessaires sur ceux-ci.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Contenus interdits — tolérance zéro.</strong> Il est strictement interdit de publier des
          Contenus illicites, diffamatoires, injurieux, haineux, discriminatoires ou incitant à la haine
          ou à la violence ; constitutifs de harcèlement, de menace ou d&apos;atteinte à la vie privée ;
          à caractère pornographique ou contraire à la dignité humaine ; portant atteinte aux droits de
          propriété intellectuelle ; comportant des données personnelles de tiers sans autorisation ; ou
          trompeurs, frauduleux ou relevant du spam. Jovial applique une tolérance zéro à l&apos;égard des
          contenus offensants et peut retirer tout Contenu contraire aux CGU ou à la loi, sans préavis.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Photos et vidéos d&apos;autres personnes.</strong> Avant de publier une photo ou une vidéo où
          l&apos;on reconnaît ou entend quelqu&apos;un, demandez-lui son accord. Toute personne concernée peut
          demander le retrait d&apos;un Contenu en écrivant à{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Licence.</strong> Vous restez propriétaire de vos Contenus. En publiant un Contenu, vous
          concédez à Jovial une licence non exclusive et gratuite permettant de l&apos;héberger, de le
          reproduire et de l&apos;afficher dans le Service, uniquement auprès des personnes autorisées par vos
          réglages de visibilité, et aux seules fins de faire fonctionner le Service. Cette licence prend
          fin à la suppression du Contenu ou du compte, sous réserve des besoins de sécurité, de preuve ou
          des obligations légales.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Aucune utilisation promotionnelle sans votre accord.</strong> Jovial n&apos;utilise jamais
          vos Contenus (photos, vidéos, publications, nom ou avatar) pour sa communication ou sa publicité,
          notamment sur son site ou ses réseaux sociaux, sans vous avoir demandé votre accord préalable et
          exprès pour le Contenu concerné. Vous pouvez retirer cet accord à tout moment en écrivant à{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 8 — Modération, signalement et sanctions</h2>
        <p className="text-gray-700 leading-relaxed">
          Le Service met à votre disposition des outils pour signaler un Contenu ou un Utilisateur,
          bloquer un Utilisateur et masquer des Contenus. Jovial peut modérer, retirer des Contenus,
          avertir, suspendre ou supprimer un compte en cas de manquement aux CGU ou à la loi, dans le
          respect de la réglementation applicable, notamment le règlement (UE) 2022/2065 sur les services
          numériques (DSA).
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 9 — Jovial+ (abonnement payant)</h2>
        <p className="text-gray-700 leading-relaxed">
          Jovial+ donne accès à des fonctionnalités additionnelles décrites dans l&apos;application. Il est
          souscrit et géré via votre compte App Store (Apple) ou Google Play (Google). Le prix, toutes
          taxes comprises, est indiqué avant la souscription. Sauf indication contraire,
          l&apos;abonnement est à reconduction automatique et se renouvelle sauf désactivation au moins
          24 heures avant la fin de la période en cours ; la gestion et la résiliation s&apos;effectuent
          dans les réglages de votre compte App Store ou Google Play. L&apos;abonnement donnant accès à un
          contenu numérique fourni immédiatement, vous demandez son exécution immédiate et renoncez à
          votre droit de rétractation dès le début de cette exécution (art. L.221-28 du code de la
          consommation).
        </p>
        <p className="text-gray-700 leading-relaxed">
          Lorsqu&apos;un essai gratuit est proposé, il n&apos;est accordé qu&apos;une fois par compte de la
          boutique (App Store ou Google Play). Sa durée est indiquée avant la souscription. Sans résiliation
          avant la fin de l&apos;essai, l&apos;abonnement payant démarre automatiquement au prix affiché. Une
          personne qui a déjà bénéficié d&apos;un essai voit directement le prix de l&apos;abonnement.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Prévente : certains événements peuvent être réservés en priorité par les membres Jovial+ pendant
          24 heures au plus. La date d&apos;ouverture de la billetterie à tous est affichée sur la fiche de
          l&apos;événement. L&apos;établissement organisateur peut l&apos;avancer à tout moment.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 9 bis — Parrainage d&apos;établissements</h2>
        <p className="text-gray-700 leading-relaxed">
          Tout Utilisateur peut obtenir dans l&apos;application un code de parrainage personnel et le
          transmettre à un établissement ou à une association qui ne dispose pas encore d&apos;un compte
          Jovial Pro.
        </p>
        <p className="text-gray-700 leading-relaxed"><strong>Conditions.</strong> Le parrainage est pris en compte uniquement si :</p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>le code est saisi lors de l&apos;inscription de l&apos;établissement ;</li>
          <li>l&apos;établissement souscrit ensuite un abonnement Jovial Pro payant ;</li>
          <li>
            l&apos;établissement s&apos;acquitte effectivement de cet abonnement : la première année réglée
            pour une offre annuelle, ou trois mois réglés pour une offre mensuelle.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Les périodes gratuites (offre fondateur, gratuité temporaire, essais), les montants remboursés et
          les ajustements liés à un changement d&apos;offre ne comptent pas. Un établissement qui quitte
          Jovial avant d&apos;avoir rempli ces conditions ne génère aucune récompense. Il est impossible de
          se parrainer soi-même, y compris au moyen d&apos;un autre compte.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Récompense.</strong> Une fois les conditions remplies, le parrain reçoit, à son choix dans
          l&apos;application :
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            un crédit Jovial de 20 euros, ou de 10 euros lorsque l&apos;établissement parrainé est une
            association ;
          </li>
          <li>
            ou, là où l&apos;abonnement Jovial+ est proposé, trois mois de Jovial+ offerts. Ils s&apos;ajoutent
            à la fin de son accès en cours. S&apos;il est abonné par Google Play, sa prochaine échéance est
            reportée d&apos;autant : il n&apos;est pas prélevé pendant cette période.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Le choix peut être fait ou modifié dans l&apos;application tant que la récompense n&apos;a pas été
          versée. Sans choix de sa part, le parrain reçoit le crédit, versé automatiquement dès que les
          conditions sont remplies. Un même Utilisateur peut recevoir au plus cinq
          crédits de parrainage sur douze mois glissants ; au-delà, la récompense prend la forme de trois mois
          de Jovial+ lorsque cet abonnement est proposé. Il est impossible de parrainer un établissement dont
          on est le titulaire, le gérant, l&apos;associé ou un membre de l&apos;équipe. La récompense est
          personnelle ; elle n&apos;est ni échangeable, ni convertible en argent, ni cessible. Le parrain est
          notifié lorsque le parrainage est validé et lorsque la récompense est versée.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Crédit Jovial.</strong> Le crédit est offert gratuitement par Jovial ; il ne peut être ni
          acheté, ni rechargé. Il s&apos;utilise uniquement pour régler une partie du prix de billets, de réservations
          d&apos;activités ou de bons plans achetés dans l&apos;application, auprès de tout établissement partenaire, à l&apos;exception de
          l&apos;établissement parrainé et de tout établissement dont le parrain est le titulaire, le gérant ou un
          membre de l&apos;équipe. Il ne peut pas être utilisé sur place, dans l&apos;établissement. Le crédit
          peut régler la totalité du prix lorsqu&apos;il suffit ; sinon, le reste est payé par carte, pour au
          moins 0,50 euro et au moins le montant de la commission de Jovial. L&apos;Utilisateur choisit à
          chaque achat d&apos;utiliser ou non son crédit. Le crédit est valable douze mois à compter de son attribution ; la date
          d&apos;expiration est indiquée dans l&apos;application. Il n&apos;est ni remboursable, ni convertible
          en argent. En cas d&apos;annulation ou de remboursement d&apos;un billet, d&apos;une réservation ou d&apos;un bon
          plan, la part payée avec le crédit
          est restituée sur le crédit, et reste utilisable au moins trente jours.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Abus.</strong> Jovial peut refuser ou annuler une récompense obtenue par fraude ou en
          violation des présentes CGU : faux établissement, comptes multiples, code diffusé de manière
          trompeuse… Jovial peut modifier ou arrêter le programme de parrainage pour l&apos;avenir. Les
          parrainages déjà validés restent acquis.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 9 ter — Codes promotionnels</h2>
        <p className="text-gray-700 leading-relaxed">
          Jovial peut diffuser, de temps en temps, des codes promotionnels (par exemple sur ses réseaux
          sociaux, chez un établissement partenaire ou à l&apos;occasion d&apos;un jeu). Saisi dans
          l&apos;application, à la rubrique « Crédit Jovial », un code donne un crédit Jovial promotionnel
          aux conditions suivantes :
        </p>
        <ul className="list-disc pl-6 space-y-1 text-gray-700">
          <li>
            il faut un compte Jovial dont l&apos;adresse e-mail est confirmée ; un même code ne peut être
            utilisé qu&apos;une fois par compte, et par une seule personne ;
          </li>
          <li>
            chaque code a un nombre d&apos;utilisations limité et une date limite de saisie : au-delà, il
            ne donne plus rien ;
          </li>
          <li>
            selon le code, le crédit obtenu s&apos;utilise chez tous les établissements partenaires qui
            vendent dans l&apos;application, chez tous sauf le ou les établissements exclus indiqués dans
            l&apos;application, ou seulement chez le ou les établissements indiqués dans
            l&apos;application, pour régler des billets, des réservations d&apos;activités ou des bons
            plans achetés dans l&apos;application ;
          </li>
          <li>
            il est valable jusqu&apos;à la date de fin fixée pour le code et indiquée dans
            l&apos;application, la même pour toutes les personnes qui l&apos;ont obtenu ; passé cette
            date, la part non utilisée est perdue ;
          </li>
          <li>
            le crédit promotionnel ne peut jamais être utilisé chez un établissement dont
            l&apos;Utilisateur est le titulaire, le gérant ou un membre de l&apos;équipe ; un code valable
            uniquement chez de tels établissements lui est refusé.
          </li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Le crédit promotionnel est offert gratuitement par Jovial : il n&apos;est ni remboursable, ni
          convertible en argent, ni cessible, et il ne peut pas être utilisé sur place, dans
          l&apos;établissement. L&apos;établissement perçoit le prix habituel, Jovial lui versant la part
          payée avec le crédit. Pour le reste, les règles du crédit Jovial de l&apos;article 9 bis
          s&apos;appliquent (paiement du reste par carte, choix à chaque achat, restitution en cas
          d&apos;annulation ou de remboursement).
        </p>
        <p className="text-gray-700 leading-relaxed">
          Jovial peut arrêter un code à tout moment pour l&apos;avenir. Il peut refuser ou annuler un
          crédit promotionnel obtenu par fraude ou en violation des présentes CGU (comptes multiples, code
          détourné ou diffusé de manière trompeuse…). En dehors de ces cas, le crédit obtenu reste
          utilisable jusqu&apos;à sa date de fin.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 10 — Billetterie, réservations et offres</h2>
        <p className="text-gray-700 leading-relaxed">
          Pour les billets, réservations et offres proposés par un Organisateur, Jovial agit en qualité
          d&apos;intermédiaire technique ; l&apos;Organisateur demeure responsable de son événement, de sa
          prestation ou de son offre (description, tenue, accès, annulation et remboursement).
          Lorsqu&apos;un paiement en ligne est requis — notamment pour les billets payants, les bons plans,
          ou les réservations pour lesquelles l&apos;établissement demande un prépaiement — il est traité
          par Stripe ; Jovial ne stocke aucune donnée de carte bancaire et peut percevoir une commission.
          De nombreuses réservations sont gratuites et ne donnent lieu à aucun paiement en ligne. Les
          conditions d&apos;annulation et de remboursement sont celles de l&apos;Organisateur, à qui toute
          réclamation relative à un événement doit être adressée en priorité.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Annulations répétées.</strong> Pour un même événement, un compte peut annuler des
          billets payants au maximum 3 fois ; une annulation qui porte sur plusieurs billets en une
          seule fois compte pour une. Les billets gratuits n&apos;entrent pas dans ce calcul, et
          l&apos;annulation de tous les billets restants reste toujours possible dans le délai fixé par
          l&apos;Organisateur. Des achats suivis d&apos;annulations en série, qui bloquent des
          places au détriment des autres participants, constituent un usage abusif du Service. En cas
          d&apos;abus, Jovial adresse d&apos;abord un avertissement ; en cas de récidive, Jovial peut
          suspendre ou supprimer le compte, conformément à l&apos;article 8. Un Organisateur peut par
          ailleurs refuser de nouvelles ventes à un acheteur ayant annulé de façon répétée chez lui,
          dans les conditions prévues par les conditions générales de vente.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 11 — Propriété intellectuelle</h2>
        <p className="text-gray-700 leading-relaxed">
          La marque « Jovial », le personnage « Jovi », les logos, l&apos;interface, les textes, graphismes
          et éléments du Service sont la propriété exclusive de Jovial ou de ses partenaires. Jovial vous
          concède un droit d&apos;utilisation personnel, non exclusif et non transférable du Service. Toute
          reproduction, représentation ou exploitation non autorisée est interdite.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 12 — Données personnelles</h2>
        <p className="text-gray-700 leading-relaxed">
          Le traitement de vos données est décrit dans la{" "}
          <a className="text-[#2B4E93] underline" href="/confidentialite">politique de confidentialité</a>,
          accessible depuis le Service.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 13 — Responsabilité</h2>
        <p className="text-gray-700 leading-relaxed">
          Le Service est fourni « en l&apos;état ». Jovial met en œuvre des moyens raisonnables pour en
          assurer le bon fonctionnement, sans garantir une disponibilité ou une absence d&apos;erreur
          permanentes. Jovial n&apos;est pas responsable des Contenus publiés par les Utilisateurs, des
          événements et offres proposés par les Organisateurs, ni des interactions, rencontres et sorties
          entre Utilisateurs, qui relèvent de votre seule responsabilité et pour lesquelles il vous
          appartient de faire preuve de prudence. Dans les limites permises par la loi, la responsabilité
          de Jovial est limitée aux dommages directs et prévisibles ; aucune stipulation ne vise à exclure
          la responsabilité de Jovial lorsque la loi l&apos;interdit, notamment à l&apos;égard des
          consommateurs.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 14 — Disponibilité et évolution du Service</h2>
        <p className="text-gray-700 leading-relaxed">
          Jovial peut faire évoluer, suspendre ou interrompre tout ou partie du Service, notamment pour
          des raisons de maintenance, de sécurité ou d&apos;évolution technique, en s&apos;efforçant de
          limiter les désagréments.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 15 — Durée, résiliation et suppression du compte</h2>
        <p className="text-gray-700 leading-relaxed">
          Les présentes CGU s&apos;appliquent pendant toute la durée d&apos;utilisation du Service. Vous
          pouvez supprimer votre compte à tout moment depuis les réglages de l&apos;application
          (« Supprimer mon compte »). Jovial peut suspendre ou supprimer un compte en cas de manquement aux
          CGU ou à la loi.
        </p>
      </section>

      <section className="space-y-3 mb-8">
        <h2 className="text-xl font-bold">Article 16 — Droit applicable et règlement des litiges</h2>
        <p className="text-gray-700 leading-relaxed">
          Les présentes CGU sont régies par le droit français. En cas de litige, contactez d&apos;abord{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>{" "}
          afin de rechercher une solution amiable. Conformément au code de la consommation, vous pouvez
          recourir gratuitement au médiateur de la consommation dont relève Jovial :
        </p>
        <p className="text-gray-700 leading-relaxed pl-4 border-l-2 border-[#EAD2A6]">
          <strong>CM2C — Centre de la Médiation de la Consommation de Conciliateurs de Justice</strong>
          <br />
          49 rue de Ponthieu, 75008 Paris — Tél. : 01 89 47 00 14 — SIRET : 831 213 871 00021
        </p>
        <p className="text-gray-700 leading-relaxed">
          À défaut de résolution amiable, les tribunaux compétents sont ceux désignés par les règles de
          droit applicables, notamment protectrices du consommateur.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold">Article 17 — Contact</h2>
        <p className="text-gray-700 leading-relaxed">
          Pour toute question relative aux présentes CGU :{" "}
          <a className="text-[#2B4E93] underline" href="mailto:hello@getjovial.fr">hello@getjovial.fr</a>.
        </p>
      </section>
    </div>
  );
}
