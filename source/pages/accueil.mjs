/* Accueil : « Hello ! Moi c'est Marine. » Ses travaux posés sur la table, son univers, six projets choisis
   (le fond prend la couleur de chaque projet), deux métiers, du croquis à l'image, clients, témoignage, portrait. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, appelFinal } from '../gabarits/commun.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'projets/carrousel-1-1600.webp' };

const TABLE = [
  { slug: 'mathilde-garcia', image: 'projets/mathilde-garcia-1', classe: 'carte-a' },
  { slug: 'royaume-bleu', image: 'projets/royaume-bleu-2', classe: 'carte-b' },
  { slug: 'carrousel', image: 'projets/carrousel-1', classe: 'carte-c', centre: true },
  { slug: 'tosta', image: 'projets/tosta-2', classe: 'carte-d' },
  { slug: 'le-botanique', image: 'projets/le-botanique-1', classe: 'carte-e' },
];
const CHOIX = [
  ['arctique', 'projets/arctique-1'], ['royaume-bleu', 'projets/royaume-bleu-1'], ['guide-biblio-explorateurs', 'projets/guide-biblio-explorateurs-1'],
  ['tosta', 'projets/tosta-1'], ['france-nature-environnement', 'projets/france-nature-environnement-1'], ['petits-commerces', 'projets/petits-commerces-4'],
];
const CROQUIS = [['rse', 1], ['proximite', 2], ['proprietaire', 3]];

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
  const alt = (slug, nom) => (P[slug].images.find((i) => i.nom === nom) || P[slug].images[0]).alt;
  const liste = (cle) => c.s(cle).split('|').map((x) => html`<li>${x}</li>`);
  const annee = (p) => p.annee || c.s('projets.sansAnnee');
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
  <div class="hero-table" data-effet="table" role="group" aria-label="${c.s('accueil.hero.region')}">
    ${TABLE.map((t) => html`<a class="hero-carte ${t.classe}" href="${c.url('projets', '', `projet=${t.slug}`)}" data-libelle="${c.libelle('projets')}" aria-label="${P[t.slug].titre}">
      ${c.media({ nom: t.image, alt: alt(t.slug, t.image), classe: 'media--oeuvre', priorite: !!t.centre, sizes: '(max-width: 760px) 45vw, 22vw', attrs: t.centre ? 'data-iris-centre' : '' })}
    </a>`)}
  </div>
</section>

<section class="manifeste" id="univers">
  <div class="conteneur manifeste-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
      <p class="manifeste-texte" data-anime="mots">${c.t('accueil.manifeste.texte')}</p>
      <p class="signature" data-anime>${c.t('accueil.manifeste.signature')}</p>
    </div>
    ${c.media({ nom: 'projets/royaume-bleu-4', alt: c.s('accueil.manifeste.alt'), classe: 'manifeste-media media--oeuvre', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="selection" id="selection" data-effet="teinte">
  <div class="conteneur">
    <div class="tete-section">
      ${titre(c, 'accueil.selection', { apres: true, attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('accueil.selection.texte')}</p>
    </div>
    <div class="choix-grille">
      ${CHOIX.map(([slug, image], i) => { const p = P[slug]; return html`<article class="choix" style="--teinte:${p.couleur}" data-teinte="${p.couleur}">
        <a class="choix-lien" href="${c.url('projets', '', `projet=${slug}`)}" data-libelle="${c.libelle('projets')}">
          ${c.media({ nom: image, alt: alt(slug, image), classe: 'choix-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}
          <span class="choix-texte">
            <span class="choix-meta">${p.client} · ${annee(p)}</span>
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

<section class="metiers" id="metiers">
  <div class="conteneur">
    ${titre(c, 'accueil.metiers', { attrs: 'data-anime="lignes"' })}
    <div class="metiers-grille">
      <article class="metier">
        ${c.media({ nom: 'projets/le-botanique-2', alt: P['le-botanique'].images[1].alt, classe: 'metier-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
        <h3>${c.t('accueil.metiers.graphiste')}</h3>
        <p>${c.t('accueil.metiers.graphisteTexte')}</p>
        <ul class="puces" data-anime="cascade">${liste('accueil.metiers.graphisteListe')}</ul>
      </article>
      <article class="metier">
        ${c.media({ nom: 'projets/2pao-1', alt: P['2pao'].images[0].alt, classe: 'metier-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
        <h3>${c.t('accueil.metiers.illustratrice')}</h3>
        <p>${c.t('accueil.metiers.illustratriceTexte')}</p>
        <ul class="puces" data-anime="cascade">${liste('accueil.metiers.illustratriceListe')}</ul>
      </article>
    </div>
    <p class="centre" data-anime>${c.lien('prestations', { classe: 'bouton bouton--contour', texte: c.t('accueil.metiers.lien') })}</p>
  </div>
</section>

<section class="croquis" id="croquis">
  <div class="conteneur">
    <div class="tete-section">
      ${titre(c, 'accueil.croquis', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('accueil.croquis.texte')}</p>
    </div>
    <div class="croquis-rangee">
      ${CROQUIS.map(([cle, n]) => html`<figure class="croquis-cadre" data-effet="croquis">
        <div class="croquis-images">
          ${c.media({ nom: `pages/croquis-${n}-couleur`, alt: c.s('accueil.croquis.couleur') + ' : ' + c.s(`accueil.croquis.${cle}`), classe: 'croquis-couleur media--oeuvre', sizes: '(max-width: 760px) 70vw, 30vw' })}
          ${c.media({ nom: `pages/croquis-${n}-trait`, alt: c.s('accueil.croquis.trait') + ' : ' + c.s(`accueil.croquis.${cle}`), classe: 'croquis-trait media--oeuvre', sizes: '(max-width: 760px) 70vw, 30vw' })}
          <span class="croquis-mine" aria-hidden="true"></span>
        </div>
        <figcaption><strong>${c.t(`accueil.croquis.${cle}`)}</strong> <span>${c.t('accueil.croquis.trait')} → ${c.t('accueil.croquis.couleur')}</span></figcaption>
      </figure>`)}
    </div>
    <p class="centre" data-anime>${c.lien('projets', { params: 'projet=herault-logement', classe: 'bouton bouton--contour', texte: c.t('accueil.croquis.lien') })}</p>
  </div>
</section>

<section class="confiance" id="clients">
  <div class="conteneur">
    ${titre(c, 'accueil.confiance', { apres: true, attrs: 'data-anime="lignes"' })}
    <ul class="chiffres-liste" data-anime="cascade">
      <li><strong class="chiffre" data-compteur="13">13</strong> <span>${c.t('accueil.confiance.c1')}</span></li>
      <li><strong class="chiffre" data-compteur="33">33</strong> <span>${c.t('accueil.confiance.c2')}</span></li>
      <li><strong class="chiffre" data-compteur="17">17</strong> <span>${c.t('accueil.confiance.c3')}</span></li>
    </ul>
  </div>
  <div class="ruban-section">
    <div class="ruban" id="ruban-clients" data-boucle-css data-ruban data-visuel data-effet="ruban-clients" role="region" aria-label="${c.s('accueil.confiance.region')}">
      <ul class="ruban-piste">${[0, 1].map((k) => c.donnees.clients.map((x) => html`<li${k ? brut(' aria-hidden="true"') : ''}>${c.media({ nom: x.image, alt: k ? '' : x.nom, classe: 'logo-client', sizes: '200px' })}</li>`))}</ul>
    </div>
    <button type="button" class="ruban-pause" data-pause-pour="ruban-clients" data-libelle-pause="${c.s('commun.pause')}" data-libelle-lecture="${c.s('commun.lecture')}"><span data-libelle-bouton>${c.t('commun.pause')}</span></button>
  </div>
</section>

<section class="temoignage" id="temoignage">
  <div class="conteneur temoignage-grille">
    ${c.media({ nom: 'projets/arctique-2', alt: P.arctique.images[1].alt, classe: 'temoignage-media media--oeuvre', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
    <figure class="citation">
      <p class="surtitre" data-anime>${c.t('accueil.temoignage.surtitre')}</p>
      <blockquote data-anime="mots"><p>${c.t('accueil.temoignage.citation')}</p></blockquote>
      <figcaption data-anime><strong>${c.t('accueil.temoignage.auteur')}</strong><br>${c.t('accueil.temoignage.fonction')}<br>${c.lien('projets', { params: 'projet=arctique', classe: 'lien-fleche', texte: c.t('accueil.temoignage.lien') })}</figcaption>
    </figure>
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
