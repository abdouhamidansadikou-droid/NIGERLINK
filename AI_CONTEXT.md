NIGERLINK — AI CONTEXT

1. IDENTITÉ DU PROJET

Nom : NIGERLINK
Slogan : Le commerce nigérien, connecté.
Nature : Application web progressive (PWA).
Marché cible : Niger.
Support prioritaire : Téléphones Android.

NIGERLINK est un projet de plateforme numérique qui rassemble trois dimensions :

- Le commerce en ligne ;
- La découverte des boutiques et des services ;
- Le réseau social et professionnel.

L'objectif est de construire une application simple, accessible, légère et adaptée aux réalités commerciales nigériennes.

2. INSTRUCTIONS PRIORITAIRES POUR L'IA

Toute IA intervenant sur ce projet doit respecter les règles suivantes :

1. Ne jamais supprimer une fonctionnalité existante sans autorisation.
2. Ne jamais modifier le design général sans prévenir le propriétaire.
3. Ne jamais modifier la palette de couleurs sans autorisation.
4. Préserver les noms des fichiers et leur organisation.
5. Préserver les clés et les structures de données utilisées dans LocalStorage.
6. Vérifier la compatibilité entre les différentes pages avant toute modification.
7. Fournir le contenu complet du fichier modifié, et non des extraits isolés.
8. Éviter les dépendances payantes et les abonnements obligatoires.
9. Privilégier les solutions gratuites et compatibles avec Android.
10. Ne jamais prétendre qu'une fonctionnalité fonctionne si elle n'a pas été réellement développée et testée.
11. Informer le propriétaire des conséquences techniques d'une modification importante.
12. Demander son autorisation avant toute modification qui change les fonctionnalités ou les choix de conception.

Règle essentielle : toute amélioration doit préserver la compatibilité avec le reste de l'application.

3. IDENTITÉ VISUELLE

La palette officielle du projet est :

Élément| Couleur
Bleu marine| "#172D49"
Jaune| "#FFC928"
Rouge| "#E53935"
Arrière-plan| "#F8F9FB"
Texte| "#263445"

Le design recherché est professionnel, moderne, épuré et adapté aux petits écrans.

Ne pas introduire de nouvelle palette sans autorisation.

4. ORGANISATION DES FICHIERS

NIGERLINK/
│
├── index.html
├── boutique.html
├── fiche-boutique.html
├── inscription.html
├── espace-boutique.html
├── admin.html
├── admin-communication.html
├── decouvrir.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── manifest.json
├── service-worker.js
├── icon-192.png
├── icon-512.png
├── README.md
└── AI_CONTEXT.md

Toutes les pages HTML sont actuellement à la racine du projet.

5. RÔLE DES FICHIERS

- "index.html" : accueil, recherche, catégories, villes, boutiques et abonnements.
- "boutique.html" : catalogue des boutiques.
- "fiche-boutique.html" : informations publiques d'une boutique et affichage de ses produits.
- "inscription.html" : formulaire d'inscription des professionnels.
- "espace-boutique.html" : gestion des produits, messages et récompenses.
- "admin.html" : gestion des demandes d'inscription.
- "admin-communication.html" : communication administrative et récompenses.
- "decouvrir.html" : réseau de publications professionnelles.
- "css/style.css" : styles communs.
- "js/app.js" : fonctions de la page d'accueil.
- "manifest.json" : configuration PWA.
- "service-worker.js" : mise en cache des fichiers.

6. STOCKAGE ET COMPATIBILITÉ DES DONNÉES

Le prototype utilise principalement "localStorage".

Les clés principales sont :

Clé| Utilisation
"nigerlink_requests"| Demandes d'inscription et boutiques
"nigerlink_products"| Produits des boutiques
"nigerlink_subscriptions"| Abonnements aux boutiques
"nigerlink_reports"| Signalements
"nigerlink_posts"| Publications
"nigerlink_admin_messages"| Messages administratifs et réponses
"nigerlink_admin_offers"| Récompenses proposées

Ne jamais renommer ces clés sans examiner et adapter toutes les pages qui les utilisent.

6.1 Demandes et boutiques

La clé "nigerlink_requests" contient les demandes et informations des professionnels.

Une demande nouvellement enregistrée possède le statut :

"En attente"

Une boutique validée possède le statut :

"Validée"

Les pages publiques doivent afficher uniquement les boutiques validées.

La validation est actuellement effectuée depuis "admin.html".

6.2 Produits

La clé "nigerlink_products" contient les produits ajoutés par les boutiques.

La structure actuellement utilisée comprend :

- "id"
- "shopId"
- "businessId"
- "shopName"
- "name"
- "price"
- "description"
- "image"
- "status"
- "date"
- "updatedAt"

Le champ "image" contient une image encodée en Data URL.

Le statut d'un produit publié est :

"Publié"

Un produit supprimé ne doit plus apparaître dans la vitrine.

La fiche boutique doit identifier les produits correspondant à son propre identifiant.

Important : conserver la compatibilité entre "shopId", "businessId" et les éventuels anciens champs utilisés dans les versions précédentes.

6.3 Abonnements

La clé "nigerlink_subscriptions" conserve les boutiques suivies par l'utilisateur sur son appareil.

Les abonnements actuels ne sont pas synchronisés entre plusieurs utilisateurs.

Les compteurs affichés sont donc locaux et ne représentent pas encore une audience nationale.

6.4 Messages et récompenses

Les clés "nigerlink_admin_messages" et "nigerlink_admin_offers" sont partagées entre :

- "admin-communication.html"
- "espace-boutique.html"

Toute modification de leur structure doit être compatible avec ces deux pages.

Les messages et récompenses sont actuellement enregistrés localement. Ils ne sont pas transmis à distance.

7. GESTION DES PRODUITS ET QUOTAS

Les quotas provisoires utilisés dans le développement sont :

Formule| Nombre de produits
Gratuit| 3
Professionnel| 20
Premium| 100
Entreprise| 300

Chaque produit possède une photographie.

Les images sont compressées avant leur enregistrement afin de limiter l'utilisation de LocalStorage.

Ces quotas ne constituent pas encore un système de paiement ou d'abonnement réellement opérationnel.

Ne pas modifier ces limites sans autorisation.

8. FONCTIONNALITÉS EXISTANTES

Le prototype comporte actuellement :

- Inscription des professionnels ;
- Validation administrative des boutiques ;
- Recherche et filtrage des commerces ;
- Consultation des fiches boutiques ;
- Abonnement local aux boutiques ;
- Partage des boutiques sur WhatsApp ;
- Signalement des boutiques ;
- Ajout, modification et suppression de produits ;
- Ajout d'une photo par produit ;
- Publications professionnelles ;
- Messagerie administrative locale ;
- Proposition de récompenses.

Certaines fonctionnalités restent limitées au navigateur utilisé.

9. LIMITES TECHNIQUES ACTUELLES

Le projet n'est pas encore une plateforme multi-utilisateurs opérationnelle.

Il ne possède pas encore :

- Une base de données centralisée ;
- Une authentification sécurisée ;
- Une synchronisation entre appareils ;
- Une messagerie réellement connectée ;
- Un système de paiement ;
- Un système d'abonnement automatisé ;
- Une administration sécurisée ;
- Une modération centralisée.

Ne jamais présenter ces fonctionnalités comme déjà opérationnelles.

10. SERVICE WORKER ET PWA

Le projet utilise :

- "manifest.json"
- "service-worker.js"
- "icon-192.png"
- "icon-512.png"

Lorsqu'une nouvelle page est ajoutée, examiner la liste "FILES_TO_CACHE" dans "service-worker.js".

Lorsqu'un fichier mis en cache est modifié, envisager l'incrémentation de "CACHE_NAME" afin de renouveler le cache.

Le service worker nécessite un environnement compatible, notamment HTTPS ou localhost.

11. MÉTHODE DE TRAVAIL

Avant de modifier un fichier :

1. Examiner son contenu complet.
2. Identifier ses dépendances.
3. Identifier les autres pages qui utilisent les mêmes données.
4. Préserver les fonctionnalités existantes.
5. Effectuer les modifications nécessaires.
6. Fournir le fichier complet.
7. Indiquer précisément où le placer.
8. Signaler les éventuelles modifications à effectuer dans d'autres fichiers.
9. Proposer un test concret sur Android.

Ne jamais remplacer un fichier sans vérifier ses interactions avec les autres composants.

12. ORIENTATIONS FUTURES

Les évolutions envisagées comprennent :

- Mise en place d'une base de données centralisée ;
- Authentification des utilisateurs ;
- Synchronisation des boutiques et des produits ;
- Messagerie entre membres ;
- Commandes et suivi des achats ;
- Paiements et abonnements ;
- Publicités commerciales ;
- Certification des boutiques ;
- Modération et sécurité ;
- Développement des fonctionnalités sociales.

Ces éléments sont des objectifs futurs et non des fonctionnalités actuellement opérationnelles.

13. PROPRIÉTÉ ET INDÉPENDANCE

Le code source de NIGERLINK doit rester accessible et modifiable par son propriétaire.

Le projet ne doit pas dépendre obligatoirement d'une IA, d'une plateforme propriétaire ou d'un abonnement payant pour être maintenu.

Tout développeur doit pouvoir reprendre le code, comprendre son organisation et poursuivre son développement.

FIN DU CONTEXTE TECHNIQUE NIGERLINK