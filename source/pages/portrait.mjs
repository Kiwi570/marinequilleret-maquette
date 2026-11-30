/* Portrait : sa photo en polaroïd au milieu de quelques travaux, son texte, ce qu'elle aime (trois travaux réels),
   ses outils, ses clients. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'portrait', fichier: 'portrait', imagePartage: 'pages/marine-portrait-768.webp' };

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
  const outils = c.s('portrait.outils.liste').split('|');
  return html`
<section class="page-ouverture page-ouverture--polaroid" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre" data-anime>${c.t('portrait.surtitre')}</p>
    ${titre(c, 'portrait', { niveau: 'h1', attrs: 'data-anime="lignes"' })}
    <p class="ouverture-intro" data-anime>${c.t('portrait.texte')}</p>
    <p class="ouverture-actions" data-anime>${c.lien('contact', { classe: 'bouton', texte: c.t('portrait.action'), attrs: 'data-action-principale data-survol="magnetique"' })} <span class="info-cle" data-info-cle>${c.t('portrait.info')}</span></p>
  </div>
  <div class="polaroids" data-effet="polaroids">
    <div class="polaroid polaroid--grand" data-iris-centre>
      ${c.media({ nom: 'pages/marine-portrait', alt: c.s('portrait.alt'), priorite: true, classe: 'polaroid-photo', sizes: '(max-width: 760px) 58vw, 24vw' })}
      <p class="polaroid-legende" aria-hidden="true">Marine</p>
    </div>
    <div class="polaroid polaroid--petit polaroid--a">${c.media({ nom: 'projets/samtinalit-1', alt: P.samtinalit.images[0].alt, classe: 'media--oeuvre', sizes: '160px' })}</div>
    <div class="polaroid polaroid--petit polaroid--b">${c.media({ nom: 'projets/carrousel-2', alt: P.carrousel.images[1].alt, classe: 'media--oeuvre', sizes: '160px' })}</div>
  </div>
</section>

<section class="histoire" id="histoire">
  <div class="conteneur histoire-grille">
    <div>
      ${titre(c, 'portrait.histoire', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('portrait.histoire.p1')}</p>
      <p data-anime>${c.t('portrait.histoire.p2')}</p>
      <p data-anime>${c.t('portrait.histoire.p3')}</p>
    </div>
    ${c.media({ nom: 'projets/mathilde-garcia-1', alt: P['mathilde-garcia'].images[0].alt, classe: 'histoire-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 42vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="aime" id="aime">
  <div class="conteneur">
    ${titre(c, 'portrait.univers', { attrs: 'data-anime="lignes"' })}
    <ul class="aime-grille" data-anime="cascade">
      ${[['un', 'projets/petits-commerces-2', 'petits-commerces'], ['deux', 'projets/royaume-bleu-2', 'royaume-bleu'], ['trois', 'projets/arctique-3', 'arctique']].map(([k, n, s]) => html`<li class="aime-carte" style="--teinte:${P[s].couleur}">
        <a href="${c.url('projets', '', `projet=${s}`)}" data-libelle="${c.libelle('projets')}">
          ${c.media({ nom: n, alt: c.s(`portrait.univers.${k}Alt`), classe: 'media--oeuvre', sizes: '(max-width: 760px) 92vw, 30vw' })}
          <strong>${c.t(`portrait.univers.${k}`)}</strong>
          <span>${c.t(`portrait.univers.${k}Texte`)}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="outils" id="outils">
  <div class="conteneur outils-grille">
    ${c.media({ nom: 'pages/croquis-crayon', alt: c.s('portrait.outils.alt'), classe: 'outils-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 48vw', attrs: 'data-anime="rideau"' })}
    <div>
      ${titre(c, 'portrait.outils', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('portrait.outils.texte')}</p>
      <ul class="pastilles" data-anime="cascade">${outils.map((o, i) => html`<li style="--i:${i}">${o}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="clients" id="clients">
  <div class="conteneur">
    ${titre(c, 'portrait.clients', { attrs: 'data-anime="lignes"' })}
    <p data-anime>${c.t('portrait.clients.texte')}</p>
    <ul class="logos-grille" data-anime="cascade" data-visuel>${c.donnees.clients.map((x) => html`<li>${c.media({ nom: x.image, alt: x.nom, classe: 'logo-client', sizes: '200px' })}</li>`)}</ul>
  </div>
</section>

${appelFinal(c)}
`;
};
