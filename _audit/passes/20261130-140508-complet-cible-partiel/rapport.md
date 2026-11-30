# Rapport d’audit

Projet : `marinequilleret-maquette` · 30/11/2026 15:08:03 · 3 min · 3 page(s) · audit complet ciblé sur /,/portrait,/contact (étapes : fichiers, mesures)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261130-140508-complet-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (117), balayage (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-133458-standard | standard | toutes | toutes | 10 | 20 | 1 | échecs |
| 20261130-135439-complet-partiel | complet | toutes | fichiers, mesures, ecran, parcours | 2 | 2 | 0 | échecs |
| **20261130-140508-complet-cible-partiel** (celle-ci) | complet | /,/portrait,/contact | fichiers, mesures | 2 | 2 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/portrait` — section#debut > div.polaroids:nth-of-type(2) > div.polaroid.polaroid--grand:nth-of-type(1) > p.polaroid-legende « Marine » — coupé par section#debut « Je suis Marine Dire bonjour 13 ans d’accompagnemen » _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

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
