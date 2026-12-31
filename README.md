# Chaos Blanket — v1.4.4

## Historique des versions

### 1.4.4 — Correctifs de stabilité

- Correction d’une régression v1.4.3 qui empêchait l’affichage des tirages et de l’onglet À propos.
- Restauration de l’avertissement de réutilisation minimale des couleurs et de l’historique complet des versions.
- Conservation de l’aide illustrée et clarification de l’exemple du calculateur.
- Tests de non-régression des onglets, tirages, notes, aide, estimation et restauration de sauvegarde.

### 1.4.3 — Aide illustrée pour le calculateur de fil

- Ajout d’un bouton **Aide** dans l’onglet **Quantité approximative de fil**.
- Popup pédagogique avec schémas simples pour montrer comment mesurer l’échantillon, saisir les dimensions finales et lire le résultat.
- Exemple concret pas à pas avec calcul en grammes, conversion en mètres et estimation du nombre de pelotes.
- Rappel clair des limites de l’estimation : tension, points, bordures, pertes et marge de sécurité.

### 1.4.2 — Historique des versions

- Historique cumulatif de toutes les versions depuis la 1.0 dans l’onglet À propos, consultable hors ligne.
- Sections dépliables par version; version actuelle ouverte par défaut.
- Historique harmonisé avec le README; aucune modification du moteur de tirage ni du modèle de sauvegarde.

### 1.4.1 — Poids et métrage

- Estimation simultanée du poids (g) et de la longueur (m), avec et sans marge de sécurité.
- Saisie de la consommation de l’échantillon en poids ou en longueur; conversion selon le rapport mètres/gramme propre à chaque fil.
- Répartition par couleur et estimation du nombre de pelotes; indication des conversions et totaux partiels si les métadonnées manquent.

### 1.4.0 — Multicolore, zoom et estimation

- Points de riz uni, bicolore et tricolore clairement distingués; variante bicolore privilégiée dans les projets migrés sans modifier l’historique.
- Génération du nombre de couleurs requis par chaque motif, avec couleurs distinctes et réutilisation minimale des couleurs de la dernière étape si nécessaire.
- Relance indépendante de chaque couleur (A, B, C selon le motif).
- Correction des couleurs d’une étape historique et conversion du point de riz uni vers le bicolore si les rangées sont compatibles; conservation des notes et du statut.
- Agrandissement des motifs dans l’atelier, la bibliothèque et l’historique; zoom de la couverture de 100 à 400 % et accès au détail des bandes.
- Estimation de fil selon les dimensions et un échantillon mesuré, marge configurable et ventilation indicative par couleur.
- Nouvel onglet À propos, liste des fonctionnalités et affichage de la version dans le pied de page.

### 1.3.0 — Notes et catalogue de fils

- Ajout, modification et suppression de plusieurs notes indépendantes pour chaque étape, même terminée; notes incluses dans les exports JSON, PDF et texte.
- Fiches de fils : marque, gamme, catégorie d’épaisseur, crochet recommandé, composition, poids, longueur, échantillon, référence de teinte et lot.
- Catalogue local initial de 11 références de Loops & Threads, Bernat et Caron avec liens sources et préremplissage des métadonnées.
- Saisie manuelle de marques et gammes inconnues, suggestions des marques de la collection et valeurs préremplies modifiables.
- Migration des anciennes sauvegardes; métadonnées historiques conservées sous forme d’instantanés.

### 1.2.0 — Application web installable (PWA)

- Package pour GitHub Pages en accès public, sans authentification ni serveur applicatif.
- Manifest PWA, icônes d’installation (dont Apple et maskable), Service Worker et cache versionné, avec chemins relatifs.
- Utilisation dans le navigateur et installation selon les capacités d’iPhone, Android et Windows; fonctionnement hors ligne après activation du cache.
- Données toujours locales; transfert entre appareils via export et import JSON.
- Guide de déploiement et de mise à jour dans le README; moteur et bibliothèque de la v1.1 conservés.

### 1.1.0 — Bibliothèque enrichie et personnalisable

- Catalogue porté de 18 variantes à 93 fiches, dont 86 admissibles au tirage à cette version; classement par familles, niveaux et techniques de référence.
- Appellations alternatives françaises et anglaises, synonymes personnalisés et notes par point; identifiant stable par technique pour éviter les doublons dans les tirages.
- Création de fiches personnelles : nom, difficulté, nombre de couleurs, cycle et préparation des rangées, séquence de couleurs, contraintes de largeur, description et lien de tutoriel.
- Recherche sans distinction d’accents ou de casse; filtres par famille, difficulté et sélection; sélection ou désélection groupée des résultats.
- Liens vers des références de crochet; migration des projets v1.0, conservation des sélections et correction de l’ordre d’initialisation du stockage.

### 1.0.0 — Première version autonome

- Application responsive en HTML/CSS/JavaScript Vanilla, sans dépendances externes ni serveur.
- Trois roulettes animées pour le point, les couleurs et le nombre de rangées; relances individuelles ou groupées et validation définitive dans l’historique.
- Restrictions portant exclusivement sur la dernière étape acceptée; les étapes plus anciennes ne limitent pas les tirages.
- Paramétrage des rangées minimum et maximum, des points et des couleurs; prise en compte des cycles et motifs multicolores.
- Bibliothèque initiale de 18 variantes illustrées schématiquement; collection de couleurs personnalisable.
- Prévisualisation progressive de la couverture, historique et suivi des étapes réalisées.
- Gestion de plusieurs projets, sauvegarde LocalStorage, import/export JSON, export PDF et copie vers le presse-papiers.

## Guide de déploiement et d’utilisation

Atelier de création de couvertures au crochet : tirages aléatoires contrôlés, catalogue de 93 fiches (86 admissibles au tirage), collection de couleurs, projets multiples et historique. Version publique pour GitHub Pages, installable en PWA (Progressive Web App).

- HTML/CSS/JavaScript Vanilla, sans compilation, npm, CDN, serveur applicatif ni compte utilisateur.
- Les projets, couleurs, notes et historiques sont enregistrés dans le `localStorage` de l'appareil, pas dans GitHub.
- Les restrictions de répétition ne concernent que la dernière étape acceptée. Le moteur autorise une réutilisation minimale des couleurs précédentes en cas de palette insuffisante (mode par défaut).

## 1. Déploiement sur GitHub Pages

1. Créer un dépôt **public** nommé `chaos-blanket` sur <https://github.com/new>. Le laisser vide si l'on utilise les commandes Git ci-dessous.
2. Extraire le ZIP. Les fichiers `index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll` et le dossier `icons/` doivent être directement à la racine du dépôt, pas dans un sous-dossier supplémentaire. Inclure les fichiers cachés `.nojekyll` et `.gitignore`.
3. Déposer les fichiers dans GitHub ou utiliser Git Bash depuis le dossier extrait :

```bash
git init -b main
git add .
git commit -m "Initial release - Chaos Blanket v1.4.4"
git remote add origin https://github.com/VOTRE_UTILISATEUR/chaos-blanket.git
git push -u origin main
```

4. Dans GitHub, ouvrir **Settings → Pages → Build and deployment**. Choisir **Deploy from a branch**, puis `main` et `/ (root)`, et enregistrer.
5. Une fois le déploiement réussi, l'adresse est `https://VOTRE_UTILISATEUR.github.io/chaos-blanket/` (remplacer le nom). Activer **Enforce HTTPS** si disponible.

Documentation : <https://docs.github.com/en/pages/quickstart>.

## 2. Installation sur les appareils

- **iPhone** : ouvrir l'adresse HTTPS dans Safari, menu de partage → Ajouter à l'écran d'accueil → activer « Ouvrir comme app web » si proposé → Ajouter. L'adresse HTTPS fonctionne aussi dans Chrome, même si Safari est recommandé pour l'installation.
- **Android / Chrome** : ouvrir l'adresse HTTPS → menu ⋮ → Installer l'application ou Ajouter à l'écran d'accueil, selon la version de Chrome.
- **Windows / Chrome** : ouvrir l'adresse HTTPS → icône d'installation dans la barre d'adresse, ou menu Chrome → options d'installation de la page.

Ouvrir l'application installée une première fois en ligne et attendre que le pied de page indique qu'elle est prête hors ligne. Tester ensuite en mode avion. Les tutoriels externes nécessitent Internet. Sur un navigateur qui ne propose pas d'installation, le site reste utilisable dans un onglet.

## 3. Migration des données v1.0 / v1.1

Dans l'ancien fichier HTML, ouvrir **Projets** et exporter la sauvegarde JSON. Dans le nouveau site (ou l'application installée), ouvrir **Projets** puis importer ce JSON. L'import remplace les données locales existantes. Effectuer une sauvegarde de celles-ci auparavant si nécessaire.

Le stockage est propre à l'origine web et au profil du navigateur. Il n'est pas synchronisé entre les appareils et, sur iOS, l'application installée peut avoir un stockage distinct de Safari. Exporter régulièrement les données JSON et les conserver hors du dépôt. Ne jamais publier une sauvegarde personnelle dans le dépôt public.

## 4. Développement local

Ouvrir `index.html` directement pour le mode HTML autonome, ou démarrer un serveur statique depuis la racine pour tester la PWA :

```bash
python -m http.server 8080
```

Ouvrir `http://localhost:8080/`. Le Service Worker fonctionne sur HTTPS ou localhost; une adresse IP HTTP sur le réseau local n'est pas suffisante.

## 5. Structure

```text
index.html                 Application HTML autonome et intégration PWA
manifest.webmanifest       Métadonnées d'installation, chemins relatifs
sw.js                      Cache hors ligne, isolé par chemin de déploiement
icons/                     Icônes PNG, maskable, Apple et source SVG
.nojekyll                  Publication statique sans Jekyll
.gitignore                 Exclusion de sauvegardes et exports usuels
README.md                  Ce guide
```

## 6. Publier une mise à jour

Modifier les fichiers, mettre à jour la version affichée dans `index.html` et **RELEASE dans `sw.js`** pour chaque publication modifiant le cache, puis commit/push. Le Service Worker met en cache les ressources lors de l'installation. Une mise à jour en attente s'active après fermeture de toutes les fenêtres contrôlées; elle ne force pas la fermeture d'un tirage en cours. Les navigations privilégient le réseau avec repli vers le cache. Le cache hors ligne et les données locales sont distincts.

## 7. Accès public et limites

Toute personne peut consulter l'application et son code source. Aucune authentification, télémétrie applicative ni synchronisation serveur n'est ajoutée. Les liens de référence ouvrent des sites externes soumis à leurs propres règles. GitHub Pages reste un hébergeur public. Aucun fichier de sauvegarde personnelle n'est inclus.

Consulter le fichier LICENSE du dépôt, si présent. La visibilité publique ne constitue pas à elle seule une autorisation générale de redistribution ou modification.

Les illustrations de points sont schématiques. Les contraintes de largeur et de tension restent à vérifier selon le patron. Le navigateur peut effacer le stockage et le cache; les exports JSON restent essentiels. Les tests sur de véritables appareils iOS/Android restent à effectuer.

## Détails techniques — notes et collection de fils

- Chaque étape acceptée possède des notes indépendantes (ajout, modification, suppression).
- Les notes sont incluses dans les sauvegardes JSON, l'historique copié et le PDF.
- Les couleurs disposent de métadonnées facultatives : marque, gamme, catégorie 0–7, crochet recommandé en mm, composition, poids et longueur de la pelote, échantillon crochet, référence de teinte et lot.
- Le catalogue embarqué `YARNS` contient 11 références de Loops & Threads, Bernat et Caron. Les champs préremplis sont éditables et chaque référence possède un lien source. Le catalogue est un échantillon, pas un inventaire exhaustif; contrôler les étiquettes. Aucune API distante n'est appelée.
- Les données des étapes acceptées sont des instantanés : les modifications ultérieures de la collection ne changent pas l'historique. Les nouvelles métadonnées ne filtrent pas les tirages.
- Le schéma passe à 3; les schémas 1 et 2 sont migrés automatiquement avec la même clé `chaos-blanket-v1`. Exporter un JSON avant la mise à jour, conserver le même domaine et chemin. Les anciennes versions ne lisent pas les sauvegardes v3.
- Pour publier la mise à jour : remplacer `index.html` et `sw.js` (et ce README). Conserver le manifest, les icônes et le reste du dépôt. Ne pas supprimer le fichier LICENSE existant. Le cache PWA passe à 1.3.0. Fermer les onglets et fenêtres de l'application, puis rouvrir en ligne pour permettre la mise à jour.

### Sources du catalogue

- Michaels Canada : fiches Soft Classic Solid et Classic Cotton.
- Ravelry : fiche Impeccable Mouline / Solids (format 4,5 oz; vérifier les variantes).
- Yarnspirations : Bernat Blanket, Baby Blanket, Super Value; Caron Simply Soft, One Pound, Cakes, All Day Cotton.
- Les URL exactes sont intégrées à chaque entrée `YARNS` dans `index.html`. Consultation : 30 décembre 2026.

### Validation

Syntaxe JavaScript et parcours UI Chromium à 390 px (document injecté, stockage simulé) : ajout depuis le catalogue, création de deux notes, modification, suppression, restauration et génération PDF / texte. La navigation réseau de Chromium est bloquée dans l'environnement de test; l'installation PWA réelle et les appareils physiques iOS/Android restent à vérifier.

### Sources des variantes du point de lin

- https://www.craftsy.com/post/crochet-linen-stitch
- https://www.lovecrafts.com/en-us/blogs/articles-us/crochet-moss-stitch-tutorial

Les estimations ne constituent pas une garantie de consommation; utiliser un échantillon représentatif.
