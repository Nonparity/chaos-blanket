# Chaos Blanket — v1.4.1

- Estimateur : affichage simultané du poids (g) et du métrage (m) pour la couverture entière, avec et sans marge, et pour les étapes acceptées. Les conversions utilisent le rapport m/g de chaque fil.
- Les totaux partiels sont explicitement signalés si des métadonnées manquent. La répartition selon les rangées demeure indicative.
- Modèle de sauvegarde inchangé; mise à jour du cache PWA.

---

# Chaos Blanket — v1.4.0

## Nouveautés v1.4

- Génération multicolore : en mode par défaut, réutilisation minimale des couleurs de la dernière étape seulement. Les couleurs d’un même motif doivent être distinctes. Chaque couleur du brouillon peut également être relancée séparément.
- Point de riz : variantes unie, bicolore et tricolore explicitement nommées; les projets des versions précédentes sélectionnant la variante unie migrent vers la variante bicolore. L’historique reste intact.
- Correction manuelle des couleurs historiques, sans effacer les notes; conversion des variantes du point de riz si le cycle de rangées le permet.
- Zoom des illustrations et de la couverture; accès aux motifs depuis chaque bande agrandie.
- Estimateur de fil par surface d’échantillon, avec ventilation provisoire par couleur, marge et conversion en pelotes selon métadonnées.
- Onglet À propos : version et liste des fonctionnalités.

Source pour les variantes du point de lin : https://www.craftsy.com/post/crochet-linen-stitch et https://www.lovecrafts.com/en-us/blogs/articles-us/crochet-moss-stitch-tutorial.

Les estimations ne constituent pas une garantie de consommation; utiliser un échantillon représentatif.

---

# Chaos Blanket — v1.3

Atelier de création de couvertures au crochet : tirages aléatoires contrôlés, catalogue de 93 fiches (86 admissibles au tirage), collection de couleurs, projets multiples et historique. Version publique pour GitHub Pages, installable en PWA (Progressive Web App).

- HTML/CSS/JavaScript Vanilla, sans compilation, npm, CDN, serveur applicatif ni compte utilisateur.
- Les projets, couleurs, notes et historiques sont enregistrés dans le `localStorage` de l'appareil, pas dans GitHub.
- Les restrictions de répétition ne concernent que la dernière étape acceptée. Le moteur métier de la v1.1 est conservé.

## 1. Déploiement sur GitHub Pages

1. Créer un dépôt **public** nommé `chaos-blanket` sur <https://github.com/new>. Le laisser vide si l'on utilise les commandes Git ci-dessous.
2. Extraire le ZIP. Les fichiers `index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll` et le dossier `icons/` doivent être directement à la racine du dépôt, pas dans un sous-dossier supplémentaire. Inclure les fichiers cachés `.nojekyll` et `.gitignore`.
3. Déposer les fichiers dans GitHub ou utiliser Git Bash depuis le dossier extrait :

```bash
git init -b main
git add .
git commit -m "Initial release - Chaos Blanket v1.2"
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
index.html                 Application et moteur métier v1.1, intégration PWA v1.2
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

Aucune licence de redistribution n'a été choisie : la visibilité publique ne constitue pas une autorisation générale de redistribution ou modification. Le propriétaire peut ajouter une licence ultérieurement.

Les illustrations de points sont schématiques. Les contraintes de largeur et de tension restent à vérifier selon le patron. Le navigateur peut effacer le stockage et le cache; les exports JSON restent essentiels. Les tests sur de véritables appareils iOS/Android restent à effectuer.

## Version 1.3 — notes et collection de fils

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
