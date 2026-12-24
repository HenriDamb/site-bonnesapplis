---
title: Famili-compte — Politique de confidentialité
updated: Dernière mise à jour : 24 décembre 2026
---

## Votre vie privée, simplement

- Les comptes d'argent de poche de vos enfants, vos réglages et l'état de votre achat restent sur votre téléphone. L'Application fonctionne hors connexion.
- Si vous choisissez « Partage entre parents », les comptes sont envoyés au téléphone de l'autre parent par un serveur relais, chiffrés de bout en bout avec une clé que seuls les deux téléphones détiennent : le serveur ne peut pas les lire. Sans ce partage, l'Application n'envoie rien.
- Hors de ce partage, seul le logiciel publicitaire de Google se connecte au réseau, pour afficher les annonces.
- Une bannière publicitaire en bas de l'écran, via Google AdMob, avec votre consentement lorsque la loi l'exige, que vous pouvez retirer pour 2,99 € par un achat unique, géré par Apple ou Google : nous ne recevons aucune donnée de paiement.

## Introduction

Famili-compte (« l'Application ») est développée et exploitée par Inflexion AI (SASU), 47 Rue Vivienne, 75002 Paris, France. Cette politique de confidentialité explique comment l'Application traite vos informations sur Android et iOS.

En bref : l'Application garde les comptes sur votre téléphone, sans compte à créer ni connexion. Inflexion AI ne collecte rien par l'Application elle-même. Ce n'est que si vous activez « Partage entre parents » que vos comptes voyagent jusqu'au téléphone de l'autre parent, chiffrés de façon que notre serveur relais ne puisse pas les lire (voir « Partage entre parents » ci-dessous). L'application est gratuite ; elle est financée par une bannière publicitaire fournie par Google AdMob, qui collecte certaines données pour afficher les annonces, comme décrit ci-dessous. Un achat unique permet de retirer cette publicité.

## Informations conservées sur votre appareil

L'Application ne conserve sur votre appareil que ce qui suit :

- **Les comptes de votre famille** : les enfants (prénom, couleur, objectif d'épargne), leurs règles d'argent de poche (montants, jours de paie, bonus, tirelire) et chaque ligne que vous notez (type, montant, date, note, libellé et nom du parent qui l'a écrite). Ils sont conservés dans l'espace de stockage de l'application, sur votre téléphone.
- **Vos réglages** : Langue, Devise, Rappel le jour de paie et Heure du rappel, et l'état du partage entre parents.
- **Les secrets du partage**, si vous l'utilisez : un jeton d'appareil aléatoire et la clé de la famille, conservés dans le Trousseau iOS ou le Keystore Android, hors de la base de l'application.
- **Des compteurs et indicateurs** : le compteur qui décide quand vous inviter à noter l'Application et, pour la publicité, le jour où une suggestion « sans pub » a été affichée pour la dernière fois. Ils restent sur votre appareil.
- **L'état de votre achat « Retirer les publicités »** (acheté ou non), pour ne plus afficher de publicité une fois l'achat fait.

Vous pouvez effacer ces données à tout moment en désinstallant l'Application. Si vous la réinstallez, « Restaurer mes achats » (dans les Réglages) retrouve votre achat auprès de la boutique.

## Autorisations demandées

- **Notifications** : si vous activez « Rappel le jour de paie », votre téléphone vous demande d'autoriser les notifications. Ce sont des notifications locales programmées par votre téléphone, qui ne passent par aucun serveur ; elles montrent les prénoms des enfants et le montant à donner. Vous pouvez refuser ou retirer cette autorisation dans les réglages de votre téléphone ; l'Application reste utilisable. Sur Android, l'Application déclare aussi qu'elle reprogramme ses rappels après un redémarrage du téléphone.
- **Appareil photo** : l'Application ne l'utilise pas. Pour lire un code d'invitation, l'autre parent vise le code avec l'appareil photo de son propre téléphone.

## Partage entre parents (facultatif)

Cette fonction est inactive tant que vous n'utilisez pas « Inviter l'autre parent » ou « J'ai reçu une invitation » dans Réglages → Partage entre parents. Rien dans cette section ne s'applique si vous ne l'utilisez jamais.

- **Ce qui est envoyé.** Chaque modification faite sur un téléphone (un enfant, une règle, une ligne, un mois confirmé) devient une opération, **chiffrée sur votre téléphone en AES-256-GCM** avec une clé de famille de 256 bits, et envoyée en HTTPS à un serveur relais exploité par Inflexion AI à play.inflexion-ai.com, hébergé par OVHcloud en France. L'autre téléphone télécharge les opérations et les déchiffre. Quand vous commencez à partager, tout l'historique du téléphone est envoyé de cette façon.
- **La clé.** La clé de la famille est créée sur le téléphone du premier parent et **n'est jamais envoyée au serveur**. Elle ne voyage que dans l'invitation (un lien, ou un code ou un QR montré à l'autre parent), après le signe « # » du lien, que les navigateurs et le système n'envoient pas à un serveur. Quiconque peut lire le message d'invitation peut lire les comptes de votre famille : ne l'envoyez qu'à l'autre parent, par un canal de confiance. Le lien d'invitation contient aussi le prénom du parent qui invite, pour que l'autre voie de quelle famille il s'agit.
- **Ce que le serveur détient.** Seulement des opérations chiffrées qu'il ne peut pas lire, et des données techniques : un identifiant aléatoire de famille, un identifiant aléatoire et l'empreinte SHA-256 du jeton de chacun des deux téléphones (deux téléphones au plus par famille), leur statut (en attente, actif), le code d'invitation (valable 24 heures, puis supprimé), l'ordre et la taille des opérations et les dates de réception. Les noms des enfants, les montants et les notes sont dans les opérations chiffrées : ni Inflexion AI ni l'hébergeur ne peuvent les lire. Il n'y a pas de compte, et aucun nom, numéro de téléphone ni adresse de messagerie n'est demandé ni conservé. Quand un parent demande à rejoindre une famille, son prénom est envoyé chiffré avec la clé de la famille : le serveur ne peut pas le lire.
- **La connexion.** Comme tout service sur internet, le serveur voit l'adresse IP de la connexion. Notre serveur ne l'utilise qu'en mémoire, pour limiter les abus, et ne l'enregistre ni ne la journalise ; aucun contenu de requête ni jeton n'est journalisé non plus.
- **Le second parent doit être accepté.** Un téléphone qui utilise une invitation ne rejoint la famille qu'après que le premier parent a touché « Accepter » sur son propre téléphone.
- **Durée de conservation.** Les opérations chiffrées restent sur le serveur tant que la famille existe ; une famille sans aucune activité depuis 24 mois (aucune requête d'un de ses téléphones) est effacée automatiquement, avec ses téléphones, ses invitations en attente et toutes ses opérations chiffrées ; la vérification a lieu chaque jour. « Quitter la famille » retire ce téléphone de la famille : il garde ses comptes mais ne les partage plus, l'autre parent garde les siens, et la famille est supprimée lorsqu'il ne reste aucun parent actif. « Effacer les données partagées » supprime la famille et toutes ses opérations chiffrées du serveur pour vos deux téléphones à la fois ; chaque téléphone garde ses propres comptes. Désinstaller l'Application n'efface pas à lui seul ce qui est sur le serveur : utilisez d'abord « Effacer les données partagées » ou « Quitter la famille ». Le serveur est sauvegardé chaque nuit ; chaque sauvegarde contient les mêmes données que le serveur et est supprimée au bout de 30 jours, si bien que des données effacées peuvent subsister jusqu'à 30 jours dans une sauvegarde. Les sauvegardes restent sur le même serveur en France, sans copie ailleurs.
- **Ouvrir un lien d'invitation** sur un téléphone où l'Application n'est pas installée affiche une page de play.inflexion-ai.com qui vous invite à installer l'Application ; la partie après le « # » n'est pas envoyée à cette page.

## Export, sauvegarde et partage

Rien ne quitte l'Application de lui-même en dehors du Partage entre parents. « Exporter une sauvegarde » et « Exporter en CSV » créent un fichier avec vos comptes, remis au menu de partage de votre appareil : vous choisissez où l'envoyer (une messagerie, un stockage en ligne, une imprimante, un autre téléphone), et il est ensuite soumis aux règles du service choisi. Une sauvegarde contient les comptes de vos enfants en clair : gardez-la en lieu sûr. Selon les réglages de votre téléphone, les sauvegardes intégrées à iOS (iCloud) ou à Android (Google) peuvent inclure les données de l'Application, mais pas les clés du partage, qui restent sur l'appareil. Elles sont gérées par Apple ou Google, pas par Inflexion AI.

## Suppression de vos données

Sur votre téléphone, « Effacer toutes les données » dans Réglages → Données efface les enfants et les lignes de ce téléphone, ou vous pouvez désinstaller l'Application. Les données du serveur relais sont supprimées comme décrit ci-dessus. Les fichiers que vous avez exportés restent là où vous les avez envoyés : c'est à vous de les supprimer.

## Publicité

Tant que vous n'avez pas retiré les publicités, l'Application affiche une bannière publicitaire en bas de l'écran (« bannière adaptative ancrée » de Google AdMob). Elle n'est pas affichée pendant la configuration du premier lancement, avant qu'un enfant existe, dans la vue enfant ni lorsque le clavier est ouvert, et plus jamais une fois l'achat effectué. Les annonces sont fournies par Google AdMob, proposé par Google Ireland Limited pour les utilisateurs de l'Espace économique européen, du Royaume-Uni et de la Suisse, et par Google LLC ailleurs.

L'Application elle-même n'a ni compte, ni connexion, ni formulaire, et vos comptes restent sur votre téléphone, sauf si vous utilisez le Partage entre parents, comme décrit ci-dessus. Inflexion AI ne reçoit aucune des données collectées par Google.

Pour afficher les annonces, les mesurer et lutter contre la fraude, le logiciel publicitaire de Google intégré à l'Application collecte, à des fins de publicité, d'analyse et de prévention de la fraude :

- La localisation approximative, déduite de votre adresse IP
- Les interactions avec l'application (annonces affichées, clics et usage de l'Application)
- Des diagnostics (plantages, performances et autres données techniques)
- Des identifiants d'appareil, dont l'identifiant publicitaire (sur iOS, seulement si vous autorisez le suivi)

Si vous êtes dans l'EEE, au Royaume-Uni ou en Suisse, un formulaire de consentement de Google (UMP) vous demande votre choix au premier lancement de l'Application, avant toute annonce personnalisée. Vous pouvez le rouvrir à tout moment dans l'Application : Réglages → Confidentialité et publicités. Si vous refusez, Google peut tout de même afficher des annonces non personnalisées, qui utilisent des données limitées comme la localisation approximative et les informations de l'appareil.

Sur iOS, le système vous demande l'autorisation de suivi (App Tracking Transparency) avant que votre identifiant publicitaire puisse être utilisé. Vous pouvez la modifier à tout moment dans Réglages iOS → Confidentialité et sécurité → Suivi.

Vous pouvez réinitialiser ou supprimer votre identifiant publicitaire à tout moment dans les réglages de votre appareil : sur Android, Paramètres → Google → Annonces (ou Paramètres → Confidentialité → Annonces, selon l'appareil) ; sur iOS, désactivez le suivi pour l'Application comme indiqué ci-dessus.

Les annonces sont limitées aux contenus adaptés aux 13 ans et plus, et certaines catégories sensibles sont exclues. L'Application est destinée aux 13 ans et plus.

Google traite ces données en tant que responsable de traitement indépendant. Pour en savoir plus, consultez [comment Google utilise les données à des fins publicitaires](https://policies.google.com/technologies/ads) et les [Règles de confidentialité de Google](https://policies.google.com/privacy).

## Achat « Retirer les publicités »

L'Application propose un achat unique de 2,99 € (« Retirer les publicités », sans abonnement) qui supprime les publicités. Il se fait uniquement par l'App Store d'Apple ou par Google Play :

L'achat « Sans publicité » est traité par Apple ou Google ; aucune donnée ne nous est transmise.

- Le paiement est traité par Apple ou Google, selon leurs propres règles de confidentialité. Inflexion AI ne voit, ne reçoit et ne conserve aucune donnée de paiement (carte, adresse de facturation, identité).
- Sur votre appareil, l'Application ne conserve que l'état de l'achat (acheté ou non), pour ne plus afficher de publicité.
- « Restaurer mes achats », dans les Réglages, demande à la boutique de confirmer votre achat, par exemple après une réinstallation ou sur un nouvel appareil, avec le même compte Apple ou Google.
- Les remboursements se demandent auprès d'Apple ou de Google, selon leurs conditions ; nous n'avons pas accès à vos paiements.

Après l'achat, l'Application n'affiche plus de publicité ni ne demande de consentement publicitaire pour l'afficher.


## Vos droits

Au titre du RGPD, vous avez le droit d'accéder à vos données personnelles, de les rectifier et de les effacer, et de retirer votre consentement à tout moment (dans l'Application : Réglages → Confidentialité et publicités). Sans le Partage entre parents, Inflexion AI ne détient aucune donnée personnelle vous concernant. Avec lui, Inflexion AI ne détient que des opérations chiffrées qu'elle ne peut pas lire, et les identifiants techniques listés ci-dessus, que vous pouvez effacer vous-même à tout moment avec « Effacer les données partagées ». Les demandes relatives aux données publicitaires sont à adresser à Google via les liens ci-dessus, celles relatives à votre paiement à Apple ou à Google, et les données conservées sur votre téléphone sont à vous de les effacer. Vous pouvez aussi déposer une réclamation auprès de la [CNIL](https://www.cnil.fr).

## Vie privée des enfants

L'app est faite pour les parents, afin de tenir les comptes d'argent de poche de leurs enfants. Un enfant peut voir son propre compte sur le téléphone d'un parent ; l'app ne lui demande et ne collecte rien. Les prénoms et les montants que vous saisissez au sujet de vos enfants restent sur votre téléphone, ou voyagent chiffrés si vous utilisez le Partage entre parents. Les annonces sont limitées aux contenus adaptés aux 13 ans et plus.

## Modifications de cette politique

Nous pouvons mettre à jour cette politique de temps à autre, par exemple lors de l'ajout de nouvelles fonctions. Toute modification sera publiée sur cette page avec une nouvelle date de révision.

## Nous contacter

L'Application ne vous demande jamais vos coordonnées. Le bouton « Votre avis » des Réglages ouvre votre messagerie pour nous écrire : votre message part alors de votre propre messagerie, et l'Application n'y ajoute que sa version, la plateforme et la langue. Pour toute question sur cette politique de confidentialité, vous pouvez joindre Inflexion AI par notre site :

[Contacter Inflexion AI](https://www.inflexion-ai.com/contact.html)
