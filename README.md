# Maquette : Marine Quilleret, graphiste et illustratrice à Montpellier

Maquette de démonstration du futur site de Marine Quilleret (site actuel : www.marinequilleret.com, sur Wix).
Adresse de la maquette : https://marinequilleret-maquette.vercel.app

Direction « Crayons de couleur » : fond crème, encre bleu nuit, corail brique pour les boutons et le trait au crayon.
Titres en Caprasimo, texte en Figtree. Ses vrais travaux sont montrés en grand, jamais recadrés ni recolorés.

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil `/` | « Hello ! Moi c’est Marine. » et cinq travaux posés sur la table | manifeste, 6 projets choisis (le fond prend la couleur du projet), deux métiers, du croquis à l’image (Hérault Logement), clients et chiffres, témoignage de l’IRD, portrait, appel |
| Projets `/projets` | grand titre puis ruban de travaux qui défile | 33 projets filtrables (identité, édition, illustration, PowerPoint), visionneuse par projet avec lien direct `?projet=…` |
| Prestations `/prestations` | ouverture scindée, bureau aux crayons | les 5 prestations du site actuel, exemples réels, travail en amont, détail graphiste et illustratrice |
| Portrait `/portrait` | sa photo en polaroïd entre deux travaux | son texte, ce qu’elle aime, ses outils, ses clients |
| Contact `/contact` | formulaire posé sur une enveloppe | formulaire qui prépare un vrai e-mail (`?type=…` prérempli), téléphone, réseaux, carte des lieux de projets |
| 404 | « Cette page s’est effacée » | gomme et copeaux de crayon |

Pages du site actuel non reprises dans la v1 : les pages projet séparées (une page par projet) et la page des mentions légales.
Tous les projets sont dans `/projets`, chacun avec son lien direct. Les pages projet séparées peuvent venir en v2.

## Modifier la maquette

- Textes : `donnees/textes/fr.json`. Projets : `donnees/projets.json`. Clients : `donnees/clients.json`. Lieux de la carte : `donnees/lieux.json`.
- Pages : `source/pages/*.mjs`, gabarit commun : `source/gabarits/commun.mjs`, style : `assets/css/site.css`, effets : `assets/js/site.js`.
- Puis `node outils/generer.mjs` : les pages `*.html` sont produites à partir des données. Ne jamais les modifier à la main.
- Images : `plan-images.json`, puis le pipeline de la bibliothèque des maquettes (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## À fournir par Marine (fiche récapitulative)

| Information | État | Où |
|---|---|---|
| Mentions légales : éditrice (Marine Quilleret, entreprise individuelle, artiste-auteur), SIRET 797 917 580 00020, siège, directrice de la publication | à compléter (les données du site actuel sont à confirmer) | pied de page |
| Hébergeur : Vercel Inc., adresse à vérifier sur vercel.com au moment de la mise en ligne | à compléter | pied de page |
| Politique de confidentialité (RGPD) : le formulaire ne fait que préparer un e-mail, rien n’est enregistré | à compléter | pied de page, formulaire de contact |
| Une seule adresse e-mail : le site actuel affiche mquilleret@gmail.com et m.quilleret@gmail.com | à confirmer | partout |
| Autres témoignages : le carrousel actuel annonce 9 témoignages, un seul a un texte (IRD) | à fournir si elle en a | accueil |
| Dates manquantes : Hilkka Domzig, Montpellier Management, Rapport 2024 de la Faculté des sciences, UCANSS, A.S.S.O.S, Anna Picazo, France Digitale, Rivière des Galets | affiché « Date non précisée » | projets |
| Nom du client des devantures du Château-d’Eau (projet personnel ?) | à confirmer | projets |
| Photo de portrait plus grande (l’actuelle fait 768 px de large) | conseillé | portrait, accueil |
| Logo de l’agence BeTrue, affiché sur le site actuel mais absent des images récupérées | à fournir | clients |

Retiré ou remplacé faute d’information : tarifs (aucun sur le site actuel, l’action principale reste « Dire bonjour ou demander un devis ») ; étapes d’une collaboration (non décrites sur le site actuel, remplacées par sa phrase sur le travail en amont) ; horaires (aucun).

## Crédits à garder sur le site final

- Les 4 images marquées « Illustration générée » (bureau aux crayons, enveloppe, pointes de crayons, gomme) ont été créées par intelligence artificielle (Grok). La mention reste sur le site final.
- Guide pour biblio-explorateurs : direction artistique et maquette par Marine Quilleret, illustrations de Gilles Macagno.
- Quartier du Fort, MG France, Osez votre santé, Le Groupement, carte de vœux Hérault Logement : avec ou sous la direction de l’agence BeTrue. Tosta : en binôme avec Valentine Berthou.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), la mention « Maquette de démonstration » du pied de page, les mentions « à compléter ».
- Remplacer les mentions « à compléter » par les vraies pages légales.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Incohérences relevées sur le site actuel

- Deux adresses e-mail (avec et sans point).
- Balises de titre copiées d’un projet à l’autre (« Mathilde Garcia » sur la page Arctique, « FNE » sur la page du Guide).
- Carrousel de 9 témoignages dont 8 vides.
- Textes alternatifs absents ou égaux au nom de fichier sur presque toutes les images.
