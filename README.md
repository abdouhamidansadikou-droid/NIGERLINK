
# NIGERLINK

### Le commerce nigérien, connecté.

NIGERLINK est une plateforme numérique qui vise à connecter les commerçants, entrepreneurs, prestataires de services et consommateurs au Niger.

Son ambition est de réunir dans une seule application le commerce en ligne, la découverte des entreprises et les échanges entre professionnels.

## 1. Les espaces de NIGERLINK

- **NIGERLINK MARKET** : boutiques, produits et services.
- **NIGERLINK CONNECT** : publications et réseau professionnel.
- **NIGERLINK BUSINESS** : gestion des boutiques, produits et communications.

## 2. Fonctionnalités développées

### Accueil
- Recherche de boutiques.
- Filtrage par activité et par ville.
- Présentation des commerces.
- Boutiques populaires et recommandées.
- Espace des abonnements.

### Boutiques
- Découverte des commerces.
- Consultation des fiches boutiques.
- Abonnement aux boutiques.
- Partage sur WhatsApp.
- Signalement des boutiques.

### Inscription professionnelle
- Formulaire d'inscription.
- Enregistrement des demandes.
- Validation ou refus par l'administration.

### Espace boutique
- Gestion des produits.
- Ajout d'une photo par produit.
- Modification et suppression des produits.
- Consultation des messages administratifs.
- Consultation des récompenses proposées.

### Découvrir
- Publications professionnelles.
- Interactions avec les publications.
- Fil d'actualité.

### Administration
- Consultation des demandes.
- Validation et refus des inscriptions.
- Suppression des demandes.
- Communication avec les boutiques.
- Gestion des récompenses.

## 3. Limites actuelles

NIGERLINK est encore un prototype local.

Les données sont principalement enregistrées dans le navigateur avec localStorage.

Cela signifie notamment :
- Les données ne sont pas encore synchronisées entre plusieurs appareils.
- Les comptes ne disposent pas encore d'une authentification réelle.
- Les messages ne sont pas encore transmis à distance.
- Les abonnements ne représentent pas encore un véritable compteur national.
- Les paiements et abonnements payants ne sont pas encore activés.
- L'administration ne dispose pas encore d'une sécurisation complète.

Ces fonctionnalités nécessiteront une infrastructure serveur et une base de données.

## 4. Organisation des fichiers

NIGERLINK/
- index.html
- boutique.html
- fiche-boutique.html
- inscription.html
- espace-boutique.html
- admin.html
- admin-communication.html
- decouvrir.html
- manifest.json
- service-worker.js
- icon-192.png
- icon-512.png
- css/
  - style.css
- js/
  - app.js
- README.md
- AI_CONTEXT.md

## 5. Technologies utilisées

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Progressive Web App (PWA)
- Service Worker

## 6. Principes de conception

- Interface simple et accessible.
- Compatibilité avec les téléphones Android.
- Consommation limitée de données mobiles.
- Photos de produits optimisées.
- Navigation claire.
- Identité visuelle cohérente.

### Couleurs principales

- Bleu marine : #172D49
- Jaune : #FFC928
- Rouge : #E53935
- Fond : #F8F9FB
- Texte : #263445

## 7. Limites des abonnements produits

Les quotas actuellement prévus pour le développement sont provisoires :

| Formule | Nombre de produits |
|---|---:|
| Gratuit | 3 |
| Professionnel | 20 |
| Premium | 100 |
| Entreprise | 300 |

Les tarifs et modalités définitifs restent à déterminer.

## 8. Prochaines étapes

1. Terminer et tester les fonctionnalités existantes.
2. Connecter l'application à une base de données.
3. Mettre en place une authentification sécurisée.
4. Développer la messagerie réelle.
5. Mettre en place les abonnements et paiements.
6. Développer les outils de modération.
7. Préparer le lancement public.

## 9. Propriété et évolution

NIGERLINK est un projet indépendant.

Son code source doit rester accessible, modifiable et transférable à tout développeur ou équipe technique, sans dépendance obligatoire à une intelligence artificielle particulière.

Toute évolution doit préserver les fonctionnalités existantes, sauf décision contraire du responsable du projet.
