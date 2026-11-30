# Rapport d’audit

Projet : `marinequilleret-maquette` · 30/11/2026 14:52:03 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261130-133458-standard` · version ?v=1
- Échecs : **10**
- À regarder : **20**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (6), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (9), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | — dispensé | v11 : objet à manipuler non obligatoire ; ici les travaux posés sur la table se cliquent et ouvrent chaque projet |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | — dispensé | v11 : pas de concept qui envahit ; le mot entouré au crayon revient dans chaque titre |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | — dispensé | v11 : conseil seulement |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### élément recouvert (2)

- **élément recouvert** — `/` — div.conteneur.apercu-grille > div:nth-of-type(2) > p:nth-of-type(2) > a.bouton.bouton--contour « Lire mon portrait » — par section#portrait > div.conteneur.apercu-grille > div.polaroid:nth-of-type(1) _(768×1024 normal)_
- **élément recouvert** — `/contact` — div.conteneur.carte-grille > figure.carte-figure > svg.carte-svg > g.lieu-point.lieu-point--principal:nth-of-type(1) — par figure.carte-figure > svg.carte-svg > g.lieu-point:nth-of-type(2) > circle _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/prestations` — article#illustration > div.offre-texte:nth-of-type(1) > p.offre-num:nth-of-type(1) « 1 » — avec article#illustration > div.offre-texte:nth-of-type(1) > h2.offre-titre « Illustration » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/prestations` — article#logotype > div.offre-texte:nth-of-type(1) > p.offre-num:nth-of-type(1) « 2 » — avec article#logotype > div.offre-texte:nth-of-type(1) > h2.offre-titre « Logotype » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/prestations` — article#identite > div.offre-texte:nth-of-type(1) > p.offre-num:nth-of-type(1) « 3 » — avec article#identite > div.offre-texte:nth-of-type(1) > h2.offre-titre « Identité visuelle » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/prestations` — article#edition > div.offre-texte:nth-of-type(1) > p.offre-num:nth-of-type(1) « 4 » — avec article#edition > div.offre-texte:nth-of-type(1) > h2.offre-titre « Design éditorial » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/prestations` — article#powerpoint > div.offre-texte:nth-of-type(1) > p.offre-num:nth-of-type(1) « 5 » — avec article#powerpoint > div.offre-texte:nth-of-type(1) > h2.offre-titre « PowerPoint » _(768×1024 normal, 320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### image non chargée (1)

- **image non chargée** — `/projets` — div.visionneuse > div.v-scene:nth-of-type(1) > figure.v-image > img _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### débordement horizontal (2)

- **débordement horizontal** — `/contact` — page large de 358 px — largeurs : 320, 800 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/portrait` — page large de 818 px — largeurs : 800, 840 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (2)

- **section sans visuel** — `/` — section#clients « Des clients passionnés de toutes tailles, de tous  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/portrait` — section#clients « Avec qui je travaille Des clients passionnés de to » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (13)

- **texte de contenu sous 13 px (ordinateur)** — `/` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div#formulaire > figure.media.contact-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/portrait` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/portrait` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations` — section#debut > figure.media.ouverture-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/prestations` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/projets` — header > div.entete-rangee > a.entete-logo > span.logo-metier:nth-of-type(2) « Graphiste et illustratrice » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/projets` — section#appel > figure.media.appel-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (2)

- **typographie française** — `/` — div.conteneur.temoignage-grille > figure.citation:nth-of-type(2) > blockquote > p « « Nous avons eu le grand plaisir de travailler ave » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/prestations` — div.conteneur.amont-grille > figure.citation.citation--grande:nth-of-type(2) > blockquote > p « « J’aime particulièrement réfléchir en amont à la  » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit standard : étapes lourdes sur /, /contact, /portrait, /prestations, /projets.
- Grille wouahou : point « 1. L’effet signature se manipule » dispensé (config.json) : v11 : objet à manipuler non obligatoire ; ici les travaux posés sur la table se cliquent et ouvrent chaque projet.
- Grille wouahou : point « 4. Quelque chose relie les sections et les pages » dispensé (config.json) : v11 : pas de concept qui envahit ; le mot entouré au crayon revient dans chaque titre.
- Grille wouahou : point « 7. L’action principale a un retour physique » dispensé (config.json) : v11 : conseil seulement.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2724 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2530 ms depuis le premier octet
- Ouverture /portrait (1366×768) : 2590 ms depuis le premier octet
- Ouverture /prestations (1366×768) : 2550 ms depuis le premier octet
- Ouverture /projets (1366×768) : 2587 ms depuis le premier octet
- Ouverture / (390×844) : 2732 ms depuis le premier octet
- Ouverture /contact (390×844) : 2585 ms depuis le premier octet
- Ouverture /portrait (390×844) : 2557 ms depuis le premier octet
- Ouverture /prestations (390×844) : 2540 ms depuis le premier octet
- film de l'ouverture /prestations 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /projets (390×844) : 2573 ms depuis le premier octet
- bords de l’écran /contact 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 477 images d’intro, 34 de voile et 193 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /portrait : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations : aucune section épinglée ou plein écran.
- Tient dans l'écran /projets : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 379, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 134, tâche la plus longue 0 ms
- Fluidité /portrait 1366×768 (molette) : 0 % d'images lentes sur 240, tâche la plus longue 0 ms
- Fluidité /prestations 1366×768 (molette) : 0 % d'images lentes sur 294, tâche la plus longue 0 ms
- Fluidité /projets 1366×768 (molette) : 0 % d'images lentes sur 381, tâche la plus longue 70 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /portrait 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /prestations 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /projets 390×844 (doigt) : 0 % d'images lentes sur 1360, tâche la plus longue 0 ms
- Vitesse / : 0.62 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /portrait : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /prestations : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /projets : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/prestations,/projets,/portrait --seulement=fichiers,mesures
```
