/* Projets : grand titre puis ruban de travaux qui défile ; les 33 projets filtrables par métier,
   chacun ouvert en visionneuse (images, client, année, rôle exact), avec son propre lien (?projet=slug). */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'projets', fichier: 'projets', imagePartage: 'projets/royaume-bleu-1-1600.webp' };

const RUBAN = ['carrousel-2', 'tosta-2', 'royaume-bleu-2', 'mathilde-garcia-2', 'arctique-5', 'petits-commerces-2', 'le-botanique-3', 'caroline-terral-2', 'litternature-2', 'quartier-du-fort-2', 'osez-votre-sante-2', 'samtinalit-2'];
const CATS = ['identite', 'edition', 'illustration', 'powerpoint'];
const SECTEURS = ['science', 'institutions', 'commerces'];
const UNE = [['arctique', 'projets/arctique-2'], ['royaume-bleu', 'projets/royaume-bleu-3'], ['guide-biblio-explorateurs', 'projets/guide-biblio-explorateurs-2']];

export default (c) => {
  const P = c.donnees.projets;
  const parNom = Object.fromEntries(P.flatMap((p) => p.images.map((i) => [i.nom, i.alt])));
  const annee = (p) => p.annee || '';
  const parSlug = Object.fromEntries(P.map((p) => [p.slug, p]));
  /* Rangement par année (la plus récente d'abord), projets sans date à la fin. */
  const groupe = (p) => (p.annee ? p.annee.slice(-4) : 'autres');
  const ANNEES = [...new Set(P.map(groupe))].sort((a, b) => (a === 'autres') - (b === 'autres') || b.localeCompare(a));
  const TRIES = [...P].sort((a, b) => groupe(b).localeCompare(groupe(a)));
  /* Données de la visionneuse : lues par site.js (textes déjà dans la page, sans JavaScript aussi). */
  const json = JSON.stringify(P.map((p) => ({ slug: p.slug, titre: p.titre, client: p.client, annee: annee(p), role: p.role, credit: p.credit, desc: p.desc, couleur: p.couleur, cats: p.cats,
    images: p.images.map((i) => ({ nom: i.nom, alt: i.alt, l: (c.donnees.images[i.nom] || {}).largeurs || [] })) }))).replace(/</g, '\\u003c');
  return html`
<section class="page-ouverture page-ouverture--ruban" id="debut">
  <div class="conteneur ouverture-texte">
    <p class="surtitre" data-anime>${c.t('projets.surtitre')}</p>
    ${titre(c, 'projets', { niveau: 'h1', attrs: 'data-anime="lignes"' })}
    <p class="ouverture-intro" data-anime>${c.t('projets.texte')}</p>
    <p class="ouverture-actions" data-anime><a class="bouton" href="#liste" data-sans-transition data-action-principale>${c.t('projets.action')}</a> <span class="info-cle" data-info-cle>${c.t('projets.info')}</span></p>
  </div>
  <div class="ruban-travaux" data-iris-centre>
    <div class="ruban-travaux-piste" id="ruban-travaux" data-boucle-css data-ruban data-effet="ruban-travaux" role="region" aria-label="${c.s('projets.region')}">
      ${[0, 1].map((k) => RUBAN.map((n) => html`<span class="ruban-travail"${k ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: `projets/${n}`, alt: k ? '' : parNom[`projets/${n}`], classe: 'media--oeuvre', priorite: !k && n === 'carrousel-2', sizes: '30vw' })}</span>`))}
    </div>
    <button type="button" class="ruban-pause ruban-pause--flottant" data-pause-pour="ruban-travaux" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="une" id="une">
  <div class="conteneur">
    <div class="tete-section">
      <h2 class="titre" data-anime="lignes">${c.t('projets.alaune')}</h2>
      <p data-anime>${c.t('projets.texteUne')}</p>
    </div>
    <ul class="une-grille" data-anime="cascade">
      ${UNE.map(([slug, image], i) => { const p = parSlug[slug]; return html`<li class="une-carte une-carte--${i ? 'petite' : 'grande'}">
        <a href="${c.url('projets', '', `projet=${slug}`)}" data-sans-transition data-projet="${slug}">
          ${c.media({ nom: image, alt: parNom[image], classe: 'media--oeuvre une-media', sizes: i ? '(max-width: 760px) 92vw, 30vw' : '(max-width: 760px) 92vw, 58vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
          <span class="projet-texte">
            <span class="projet-meta"><span class="pastille" style="--teinte:${p.couleur}" aria-hidden="true"></span>${[p.annee, ...p.cats.map((k) => c.s(`categories.${k}`))].filter(Boolean).join(' · ')}</span>
            <span class="projet-titre">${p.titre}</span>
            <span class="projet-client">${p.client}</span>
            <span class="projet-role">${p.role}${p.credit ? ` · ${p.credit}` : ''}</span>
          </span>
        </a>
      </li>`; })}
    </ul>
  </div>
</section>

<section class="liste-projets" id="liste">
  <div class="conteneur">
    <div class="filtres">
      <div class="filtres-groupe" role="group" aria-label="${c.s('projets.metier')}">
        <p class="filtres-titre" aria-hidden="true">${c.t('projets.metier')}</p>
        <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('categories.tous')} <span>${P.length}</span></button>
        ${CATS.map((k) => html`<button type="button" class="filtre" data-filtre="${k}" aria-pressed="false">${c.t(`categories.${k}`)} <span>${P.filter((p) => p.cats.includes(k)).length}</span></button>`)}
      </div>
      <div class="filtres-groupe" role="group" aria-label="${c.s('projets.secteurs')}">
        <p class="filtres-titre" aria-hidden="true">${c.t('projets.secteurs')}</p>
        <button type="button" class="filtre" data-secteur="tous" aria-pressed="true">${c.t('secteurs.tous')}</button>
        ${SECTEURS.map((k) => html`<button type="button" class="filtre" data-secteur="${k}" aria-pressed="false">${c.t(`secteurs.${k}`)} <span>${P.filter((p) => p.secteur === k).length}</span></button>`)}
      </div>
      <p class="filtres-compte" role="status"><span data-compte>${P.length}</span> ${c.t('projets.compte')}</p>
    </div>
    <ul class="projets-grille" data-anime="cascade">
      ${ANNEES.map((a) => [html`<li class="annee" data-annee="${a}"><span>${a === 'autres' ? c.t('projets.autres') : a}</span></li>`,
        TRIES.filter((p) => groupe(p) === a).map((p) => html`<li class="projet" id="projet-${p.slug}" data-cats="${p.cats.join(' ')}" data-secteur="${p.secteur}" data-groupe="${a}" style="--teinte:${p.couleur}">
        <a class="projet-lien" href="${c.url('projets', '', `projet=${p.slug}`)}" data-sans-transition data-projet="${p.slug}">
          ${c.media({ nom: p.images[0].nom, alt: p.images[0].alt, classe: 'projet-media media--oeuvre', sizes: '(max-width: 760px) 46vw, (max-width: 1100px) 30vw, 380px' })}
          <span class="projet-texte">
            <span class="projet-meta"><span class="pastille" aria-hidden="true"></span>${[p.annee, ...p.cats.map((k) => c.s(`categories.${k}`))].filter(Boolean).join(' · ')}</span>
            <span class="projet-titre">${p.titre}</span>
            <span class="projet-client">${p.client}</span>
            <span class="projet-role">${p.role}${p.credit ? ` · ${p.credit}` : ''}</span>
            <span class="projet-nombre">${p.images.length} ${p.images.length > 1 ? c.t('projets.images') : c.t('projets.image')}</span>
          </span>
        </a>
      </li>`)])}
    </ul>
  </div>
</section>

${appelFinal(c)}

<div class="visionneuse" data-visionneuse data-recouvrement role="dialog" aria-modal="true" aria-labelledby="v-titre" hidden>
  <div class="v-scene">
    <figure class="v-image" data-v-cadre></figure>
    <button type="button" class="v-fleche v-prec" data-v-prec aria-label="${c.s('projets.precedent')}">←</button>
    <button type="button" class="v-fleche v-suiv" data-v-suiv aria-label="${c.s('projets.suivant')}">→</button>
    <p class="v-aide">${c.t('projets.glisser')} · <span data-v-pos></span></p>
  </div>
  <div class="v-fiche">
    <button type="button" class="v-fermer" data-v-fermer>${c.t('commun.fermer')}</button>
    <p class="surtitre" data-v-meta></p>
    <h2 id="v-titre" data-v-titre></h2>
    <dl class="v-infos">
      <div><dt>${c.t('projets.client')}</dt><dd data-v-client></dd></div>
      <div><dt>${c.t('projets.annee')}</dt><dd data-v-annee></dd></div>
      <div><dt>${c.t('projets.role')}</dt><dd data-v-role></dd></div>
      <div data-v-credit-bloc><dt>${c.t('projets.credit')}</dt><dd data-v-credit></dd></div>
    </dl>
    <p data-v-desc></p>
    <ul class="v-vignettes" data-v-vignettes></ul>
    <p><a class="bouton" href="${c.url('contact')}" data-v-contact data-libelle="${c.libelle('contact')}">${c.t('projets.semblable')}</a></p>
    <p class="v-autres"><button type="button" class="lien" data-v-projet="-1">${c.t('projets.projetPrecedent')}</button> <button type="button" class="lien" data-v-projet="1">${c.t('projets.projetSuivant')}</button></p>
  </div>
</div>
<script type="application/json" id="donnees-projets">${brut(json)}</script>
`;
};
