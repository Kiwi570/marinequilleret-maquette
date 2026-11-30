/* Accueil v2 : « Hello ! Moi c'est Marine. » et ses travaux posés sur la table (on les attrape, on les pose ailleurs),
   son univers, Le Royaume Bleu qui s'ouvre en plein écran, six projets choisis, du croquis à l'image (on tire le crayon,
   sur bleu nuit), ils m'ont fait confiance (chiffres, témoignage, logos), portrait, appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'projets/carrousel-1-1600.webp' };

const TABLE = [
  { slug: 'mathilde-garcia', image: 'projets/mathilde-garcia-1', classe: 'carte-a' },
  { slug: 'quartier-du-fort', image: 'projets/quartier-du-fort-1', classe: 'carte-b' },
  { slug: 'carrousel', image: 'projets/carrousel-1', classe: 'carte-c', centre: true },
  { slug: 'tosta', image: 'projets/tosta-2', classe: 'carte-d' },
  { slug: 'le-botanique', image: 'projets/le-botanique-1', classe: 'carte-e' },
];
const CHOIX = [
  ['arctique', 'projets/arctique-1'], ['royaume-bleu', 'projets/royaume-bleu-5'], ['guide-biblio-explorateurs', 'projets/guide-biblio-explorateurs-1'],
  ['caroline-terral', 'projets/caroline-terral-1'], ['france-nature-environnement', 'projets/france-nature-environnement-1'], ['petits-commerces', 'projets/petits-commerces-4'],
];
const CROQUIS = [['rse', 1], ['proximite', 2], ['proprietaire', 3]];

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
  const alt = (slug, nom) => (P[slug].images.find((i) => i.nom === nom) || P[slug].images[0]).alt;
  const annee = (p) => (p.annee ? ` · ${p.annee}` : '');
  const imgs = c.donnees.images;
  /* Sources des paires de croquis, lues par site.js pour changer d'illustration sans images cachées. */
  const paires = JSON.stringify(CROQUIS.map(([cle, n]) => ({ cle, nom: c.s(`accueil.croquis.${cle}`), trait: `pages/croquis-${n}-trait`, couleur: `pages/croquis-${n}-couleur`,
    lt: imgs[`pages/croquis-${n}-trait`].largeurs, lc: imgs[`pages/croquis-${n}-couleur`].largeurs,
    altTrait: `${c.s('accueil.croquis.trait')} : ${c.s(`accueil.croquis.${cle}`)}`, altCouleur: `${c.s('accueil.croquis.couleur')} : ${c.s(`accueil.croquis.${cle}`)}` }))).replace(/</g, '\\u003c');
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-apparait" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap" data-grille="typo"><span class="hero-hello" aria-hidden="true">${brut([...'Hello'].map((l, i) => `<span class="lettre l${i}">${l}</span>`).join(''))}<span class="lettre l5">&nbsp;!</span></span><span class="visuellement-cache">${c.t('accueil.hero.titre1')}</span> <span class="hero-ligne">${c.t('accueil.hero.titre2')}</span> <span class="hero-ligne hero-nom">${c.t('accueil.hero.titre3')}</span></h1>
    <p class="hero-intro hero-apparait" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions hero-apparait" data-anime="gsap">
      ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#selection" data-sans-transition>${c.t('accueil.hero.action2')}</a>
    </p>
    <p class="hero-info hero-apparait" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-table" data-effet="table" data-grille="manipuler" role="group" aria-label="${c.s('accueil.hero.region')}">
    ${TABLE.map((t) => html`<a class="hero-carte ${t.classe}" href="${c.url('projets', '', `projet=${t.slug}`)}" data-libelle="${c.libelle('projets')}" aria-label="${P[t.slug].titre}" draggable="false">
      ${c.media({ nom: t.image, alt: alt(t.slug, t.image), classe: 'media--oeuvre', priorite: !!t.centre, sizes: '(max-width: 760px) 45vw, 24vw', attrs: t.centre ? 'data-iris-centre' : '' })}
    </a>`)}
    <button type="button" class="table-ranger" data-ranger>${c.t('accueil.hero.ranger')}</button>
    <p class="table-indice" aria-hidden="true"><span class="aide-souris">${c.t('accueil.hero.indice')}</span><span class="aide-tactile">${c.t('accueil.hero.indiceTactile')}</span></p>
  </div>
</section>

<section class="manifeste" id="univers">
  <div class="conteneur manifeste-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
      <p class="manifeste-texte" data-anime="mots">${c.tb('accueil.manifeste.texte')}</p>
      <p class="signature" data-anime>${c.t('accueil.manifeste.signature')}</p>
    </div>
    ${c.media({ nom: 'projets/osez-votre-sante-1', alt: c.s('accueil.manifeste.alt'), classe: 'manifeste-media media--oeuvre', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="plein" id="royaume-bleu" data-fx="plein-ecran" style="--fx-longueur: 210svh" aria-label="${c.s('accueil.plein.titre')}">
  <div data-collant>
    ${c.media({ nom: 'projets/royaume-bleu-1', alt: c.s('accueil.plein.alt'), classe: 'plein-media', sizes: '100vw', attrs: 'data-fx-cible' })}
    <p class="plein-mots" aria-hidden="true" data-audit-ignorer><span data-fx-ecarte="g">${c.t('accueil.plein.gauche')}</span> <span data-fx-ecarte="d">${c.t('accueil.plein.droite')}</span></p>
    <p class="plein-legende" data-fx-apres>${c.t('accueil.plein.legende')} · ${c.lien('projets', { params: 'projet=royaume-bleu', texte: c.t('accueil.plein.lien') })}</p>
  </div>
</section>

<section class="selection" id="selection" data-effet="teinte">
  <div class="conteneur">
    <div class="tete-section">
      ${titre(c, 'accueil.selection', { apres: true, attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('accueil.selection.texte')}</p>
    </div>
    <div class="choix-grille">
      ${CHOIX.map(([slug, image]) => { const p = P[slug]; return html`<article class="choix" style="--teinte:${p.couleur}" data-teinte="${p.couleur}">
        <a class="choix-lien" href="${c.url('projets', '', `projet=${slug}`)}" data-libelle="${c.libelle('projets')}">
          ${c.media({ nom: image, alt: alt(slug, image), classe: 'choix-media media--oeuvre', sizes: '(max-width: 760px) 46vw, 30vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
          <span class="choix-texte">
            <span class="choix-meta"><span class="pastille" aria-hidden="true"></span>${p.client}${annee(p)}</span>
            <span class="choix-titre">${p.titre}</span>
            <span class="choix-role">${p.role}</span>
            <span class="choix-ouvrir">${c.t('accueil.selection.ouvrir')}</span>
          </span>
        </a>
      </article>`; })}
    </div>
    <p class="centre" data-anime>${c.lien('projets', { classe: 'bouton', texte: c.t('accueil.selection.lien'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>

<section class="croquis" id="croquis">
  <div class="conteneur croquis-grille">
    <div class="croquis-texte">
      ${titre(c, 'accueil.croquis', { attrs: 'data-anime="lignes"', classe: 'titre--clair' })}
      <p data-anime>${c.t('accueil.croquis.texte')}</p>
      <div class="croquis-onglets" role="group" aria-label="${c.s('accueil.croquis.onglets')}">
        ${CROQUIS.map(([cle, n], i) => html`<button type="button" class="croquis-onglet" data-paire="${i}" aria-pressed="${i ? 'false' : 'true'}">
          ${c.media({ nom: `pages/croquis-${n}-couleur`, alt: '', classe: 'onglet-vignette media--oeuvre', sizes: '64px' })}
          <span>${c.t(`accueil.croquis.${cle}`)}</span></button>`)}
      </div>
      <p class="croquis-aide"><span class="aide-souris">${c.t('accueil.croquis.aide')}</span><span class="aide-tactile">${c.t('accueil.croquis.aideTactile')}</span></p>
      <p class="croquis-lien">${c.lien('projets', { params: 'projet=herault-logement', classe: 'bouton bouton--clair', texte: c.t('accueil.croquis.lien') })}</p>
    </div>
    <figure class="croquis-cadre" data-effet="croquis">
      <div class="croquis-images">
        ${c.media({ nom: 'pages/croquis-1-couleur', alt: `${c.s('accueil.croquis.couleur')} : ${c.s('accueil.croquis.rse')}`, classe: 'croquis-couleur media--oeuvre', sizes: '(max-width: 760px) 74vw, 460px' })}
        ${c.media({ nom: 'pages/croquis-1-trait', alt: `${c.s('accueil.croquis.trait')} : ${c.s('accueil.croquis.rse')}`, classe: 'croquis-trait media--oeuvre', sizes: '(max-width: 760px) 74vw, 460px' })}
        <span class="croquis-mine" aria-hidden="true"></span>
        <div class="croquis-poignee" role="slider" tabindex="0" aria-label="${c.s('accueil.croquis.poignee')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0 %">
          <svg viewBox="0 0 24 120" width="24" height="120" aria-hidden="true" focusable="false"><rect x="4" y="2" width="16" height="92" rx="3" fill="#C2412A"/><rect x="4" y="2" width="16" height="10" rx="3" fill="#E9A23B"/><path d="M4 94h16l-8 22z" fill="#EBD3B0"/><path d="M9.5 108h5l-2.5 8z" fill="#2A2420"/></svg>
        </div>
      </div>
      <figcaption><strong data-croquis-nom>${c.t('accueil.croquis.rse')}</strong> <span>${c.t('accueil.croquis.trait')} → ${c.t('accueil.croquis.couleur')}</span></figcaption>
    </figure>
  </div>
  <script type="application/json" id="donnees-croquis">${brut(paires)}</script>
</section>

<section class="confiance" id="clients">
  <div class="conteneur">
    <div class="tete-section">
      ${titre(c, 'accueil.confiance', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('accueil.confiance.texte')}</p>
    </div>
    <div class="confiance-grille">
      <ul class="chiffres-liste" data-anime="cascade">
        <li><strong class="chiffre" data-compteur="13">13</strong> <span>${c.t('accueil.confiance.c1')}</span></li>
        <li><strong class="chiffre" data-compteur="33">33</strong> <span>${c.t('accueil.confiance.c2')}</span></li>
        <li><strong class="chiffre" data-compteur="17">17</strong> <span>${c.t('accueil.confiance.c3')}</span></li>
      </ul>
      <figure class="citation">
        <p class="surtitre" data-anime>${c.t('accueil.temoignage.surtitre')}</p>
        <blockquote data-anime="mots"><p>${c.t('accueil.temoignage.citation')}</p></blockquote>
        <figcaption data-anime><strong>${c.t('accueil.temoignage.auteur')}</strong><br>${c.t('accueil.temoignage.fonction')}<br>${c.lien('projets', { params: 'projet=arctique', classe: 'lien-fleche', texte: c.t('accueil.temoignage.lien') })}</figcaption>
      </figure>
    </div>
  </div>
  <div class="ruban-section">
    <div class="ruban" id="ruban-clients" data-boucle-css data-ruban data-visuel data-effet="ruban-clients" role="region" aria-label="${c.s('accueil.confiance.region')}">
      <ul class="ruban-piste">${[0, 1].map((k) => c.donnees.clients.map((x) => html`<li${k ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: x.image, alt: k ? '' : x.nom, classe: 'logo-client', sizes: '200px' })}</li>`))}</ul>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-clients" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="apercu-portrait" id="portrait">
  <div class="conteneur apercu-grille">
    <div class="polaroid" data-fx="vitesse" data-fx-force="3">
      ${c.media({ nom: 'pages/marine-portrait', alt: c.s('accueil.portrait.alt'), classe: 'polaroid-photo', sizes: '(max-width: 760px) 60vw, 22vw' })}
    </div>
    <div>
      ${titre(c, 'accueil.portrait', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('accueil.portrait.texte')}</p>
      <p data-anime>${c.lien('portrait', { classe: 'bouton bouton--contour', texte: c.t('accueil.portrait.lien') })}</p>
    </div>
  </div>
</section>

${appelFinal(c)}
`;
};
