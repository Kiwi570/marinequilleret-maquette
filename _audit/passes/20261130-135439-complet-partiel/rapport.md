# Rapport d’audit

Projet : `marinequilleret-maquette` · 30/11/2026 15:03:23 · 9 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran, parcours)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261130-135439-complet-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-133458-standard | standard | toutes | toutes | 10 | 20 | 1 | échecs |
| **20261130-135439-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran, parcours | 2 | 2 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info.hero-apparait:nth-of-type(4) « 13 ans · 33 projets à voir · Montpellier » _(1000×560 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/portrait` — page large de 802 px — largeurs : 780, 800, 820, 840, 860 px _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/` — section#clients « Des clients passionnés de toutes tailles, de tous  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 39 min de travail pour 115 min de budget, 6 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun lien profond vers une section d’une autre page.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /portrait : aucune section épinglée ou plein écran.
- Tient dans l'écran /prestations : aucune section épinglée ou plein écran.
- Tient dans l'écran /projets : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/portrait --seulement=fichiers,mesures
```
