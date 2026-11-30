/* Prestations : ouverture scindée (titre à gauche, bureau aux crayons à droite), les cinq prestations du site actuel
   avec des exemples réels liés aux projets, sa phrase sur le travail en amont, le détail graphiste / illustratrice. */
import { html } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'prestations', fichier: 'prestations', imagePartage: 'grok/prestations-ouverture-1280.webp' };

const OFFRES = [
  { cle: 'illustration', type: 'illustration', exemples: ['royaume-bleu', 'herault-logement', 'arctique'] },
  { cle: 'logotype', type: 'identite', exemples: ['samtinalit', 'ampholia-fragrances', 'le-groupement'] },
  { cle: 'identite', type: 'identite', exemples: ['tosta', 'le-botanique', 'mathilde-garcia'] },
  { cle: 'edition', type: 'edition', exemples: ['guide-biblio-explorateurs', 'mg-france', 'saint-papoul'] },
  { cle: 'powerpoint', type: 'powerpoint', exemples: ['newrest'] },
];

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
  const liste = (cle) => c.s(cle).split('|').map((x) => html`<li>${x}</li>`);
  return html`
<section class="page-ouverture page-ouverture--scindee" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre" data-anime>${c.t('prestations.surtitre')}</p>
    ${titre(c, 'prestations', { niveau: 'h1', attrs: 'data-anime="lignes"' })}
    <p class="ouverture-intro" data-anime>${c.t('prestations.texte')}</p>
    <p class="ouverture-actions" data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('prestations.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="info-cle" data-info-cle data-anime>${c.t('prestations.info')}</p>
  </div>
  ${c.media({ nom: 'grok/prestations-ouverture', alt: c.s('prestations.alt'), priorite: true, classe: 'ouverture-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
</section>

<section class="offres" id="offres">
  <div class="conteneur">
    ${OFFRES.map((o, i) => html`<article class="offre${i % 2 ? ' offre--inverse' : ''}" id="${o.cle}">
      <div class="offre-texte">
        <p class="offre-num" aria-hidden="true">${String(i + 1)}</p>
        <h2 class="offre-titre" data-anime="lignes">${c.t(`prestations.${o.cle}.titre`)}</h2>
        <p data-anime>${c.t(`prestations.${o.cle}.texte`)}</p>
        <p data-anime>${c.lien('contact', { params: `type=${o.type}`, classe: 'lien-fleche', texte: c.t('prestations.demander') })}</p>
      </div>
      <div class="offre-exemples">
        <p class="surtitre">${c.t('prestations.exemples')}</p>
        <ul data-anime="cascade" class="exemples exemples--${o.exemples.length === 1 ? 'seul' : o.exemples.length}">${(o.exemples.length === 1 ? P[o.exemples[0]].images.map((im) => [o.exemples[0], im]) : o.exemples.map((s) => [s, P[s].images[0]])).map(([s, im]) => html`<li><a href="${c.url('projets', '', `projet=${s}`)}" data-libelle="${c.libelle('projets')}" style="--teinte:${P[s].couleur}">
          ${c.media({ nom: im.nom, alt: im.alt, classe: 'media--oeuvre', sizes: o.exemples.length === 1 ? '(max-width: 760px) 92vw, 26vw' : '(max-width: 760px) 44vw, 18vw' })}
          <span><span class="pastille" aria-hidden="true"></span>${P[s].titre}</span></a></li>`)}</ul>
      </div>
    </article>`)}
  </div>
</section>

<section class="amont" id="amont">
  <div class="conteneur amont-grille">
    ${c.media({ nom: 'pages/croquis-crayon', alt: c.s('portrait.outils.alt'), classe: 'amont-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
    <figure class="citation citation--grande">
      <blockquote data-anime="mots"><p>${c.t('prestations.amont.citation')}</p></blockquote>
      <figcaption data-anime>${c.t('prestations.amont.auteur')}</figcaption>
    </figure>
  </div>
</section>

<section class="detail" id="detail">
  <div class="conteneur">
    ${titre(c, 'prestations.detail', { attrs: 'data-anime="lignes"' })}
    <div class="detail-grille">
      <div class="detail-colonne">
        <h3>${c.t('prestations.detail.graphiste')}</h3>
        <ul class="puces" data-anime="cascade">${liste('prestations.detail.graphisteListe')}</ul>
        ${c.media({ nom: 'projets/tosta-4', alt: P.tosta.images[3].alt, classe: 'detail-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
      </div>
      <div class="detail-colonne">
        <h3>${c.t('prestations.detail.illustratrice')}</h3>
        <ul class="puces" data-anime="cascade">${liste('prestations.detail.illustratriceListe')}</ul>
        ${c.media({ nom: 'projets/petits-commerces-3', alt: P['petits-commerces'].images[2].alt, classe: 'detail-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
      </div>
    </div>
  </div>
</section>

${appelFinal(c)}
`;
};
