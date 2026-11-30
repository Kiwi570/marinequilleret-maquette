/* Projets : grand titre puis ruban de travaux qui défile ; les 33 projets filtrables par métier,
   chacun ouvert en visionneuse (images, client, année, rôle exact), avec son propre lien (?projet=slug). */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'projets', fichier: 'projets', imagePartage: 'projets/royaume-bleu-1-1600.webp' };

const RUBAN = ['carrousel-1', 'tosta-1', 'royaume-bleu-1', 'mathilde-garcia-1', 'arctique-1', 'petits-commerces-2', 'le-botanique-1', 'caroline-terral-1', 'litternature-1', 'quartier-du-fort-1', 'osez-votre-sante-1', 'samtinalit-1'];
const CATS = ['identite', 'edition', 'illustration', 'powerpoint'];

export default (c) => {
  const P = c.donnees.projets;
  const parNom = Object.fromEntries(P.flatMap((p) => p.images.map((i) => [i.nom, i.alt])));
  const annee = (p) => p.annee || c.s('projets.sansAnnee');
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
      ${[0, 1].map((k) => RUBAN.map((n) => html`<span class="ruban-travail"${k ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: `projets/${n}`, alt: k ? '' : parNom[`projets/${n}`], classe: 'media--oeuvre', priorite: !k && n === 'carrousel-1', sizes: '30vw' })}</span>`))}
    </div>
    <button type="button" class="ruban-pause ruban-pause--flottant" data-pause-pour="ruban-travaux" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="liste-projets" id="liste">
  <div class="conteneur">
    <div class="filtres" role="group" aria-label="${c.s('projets.filtres')}">
      <button type="button" class="filtre" data-filtre="tous" aria-pressed="true">${c.t('categories.tous')} <span>${P.length}</span></button>
      ${CATS.map((k) => html`<button type="button" class="filtre" data-filtre="${k}" aria-pressed="false">${c.t(`categories.${k}`)} <span>${P.filter((p) => p.cats.includes(k)).length}</span></button>`)}
      <p class="filtres-compte" role="status"><span data-compte>${P.length}</span> ${c.t('projets.compte')}</p>
    </div>
    <ul class="projets-grille" data-anime="cascade">
      ${P.map((p) => html`<li class="projet" id="projet-${p.slug}" data-cats="${p.cats.join(' ')}" style="--teinte:${p.couleur}">
        <a class="projet-lien" href="${c.url('projets', '', `projet=${p.slug}`)}" data-sans-transition data-projet="${p.slug}">
          ${c.media({ nom: p.images[0].nom, alt: p.images[0].alt, classe: 'projet-media media--oeuvre', sizes: '(max-width: 760px) 46vw, (max-width: 1100px) 30vw, 380px' })}
          <span class="projet-texte">
            <span class="projet-meta">${annee(p)} · ${p.cats.map((k) => c.s(`categories.${k}`)).join(', ')}</span>
            <span class="projet-titre">${p.titre}</span>
            <span class="projet-client">${p.client}</span>
            <span class="projet-role">${p.role}${p.credit ? ` · ${p.credit}` : ''}</span>
            <span class="projet-nombre">${p.images.length} ${c.t('projets.images')}</span>
          </span>
        </a>
      </li>`)}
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
