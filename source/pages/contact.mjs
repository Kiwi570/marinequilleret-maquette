/* Contact : outil d'abord. Un formulaire qui prépare un vrai e-mail (mailto prérempli, rien n'est envoyé par le site),
   les coordonnées, les réseaux, et une carte schématique des lieux de ses projets. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre } from '../gabarits/commun.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

/* Contour schématique de la France (latitude, longitude), projeté en x/y. */
const CONTOUR = [[51.05, 2.5], [50.6, 3.2], [50.1, 4.2], [49.9, 4.85], [49.5, 5.9], [49.1, 6.8], [49.0, 8.2], [48.3, 7.75], [47.6, 7.55], [47.4, 6.9], [46.4, 6.1], [46.2, 6.8], [45.9, 7.0], [45.1, 6.65], [44.4, 6.9], [43.8, 7.5], [43.1, 6.2], [43.25, 5.3], [43.4, 4.6], [43.45, 3.6], [43.1, 3.05], [42.45, 3.15], [42.7, 1.75], [42.8, 0.6], [43.0, -0.7], [43.35, -1.8], [44.6, -1.25], [45.6, -1.2], [46.2, -1.5], [47.0, -2.2], [47.3, -2.6], [47.7, -3.4], [48.0, -4.7], [48.6, -4.65], [48.8, -3.1], [48.65, -2.0], [48.7, -1.55], [49.7, -1.9], [49.4, -1.2], [49.35, 0.0], [49.75, 0.35], [50.1, 1.5], [50.95, 1.65]];
const LAT0 = 51.3, LON0 = -5.2, K = 60, COS = Math.cos(46.5 * Math.PI / 180);
const xy = ([lat, lon]) => [((lon - LON0) * COS * K).toFixed(1), ((LAT0 - lat) * K).toFixed(1)];

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
  const chemin = 'M' + CONTOUR.map((p) => xy(p).join(' ')).join(' L') + ' Z';
  const f = (k) => c.t(`contact.formulaire.${k}`);
  return html`
<section class="page-ouverture page-ouverture--contact" id="debut">
  <div class="ouverture-texte">
    <p class="surtitre" data-anime>${c.t('contact.surtitre')}</p>
    ${titre(c, 'contact', { niveau: 'h1', attrs: 'data-anime="lignes"' })}
    <p class="ouverture-intro" data-anime>${c.t('contact.texte')}</p>
    <div class="coordonnees" data-anime="cascade">
      <p><span class="surtitre">${c.t('contact.coordonnees.email')}</span><br><a class="bouton coord-bouton" href="mailto:${c.site.contact.email}" data-action-principale>${c.site.contact.email}</a></p>
      <p><span class="surtitre">${c.t('contact.coordonnees.tel')}</span><br><a class="coord-grand" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="info-cle" data-info-cle>${c.t('contact.coordonnees.ville')}</p>
      <ul class="reseaux">${c.site.reseaux.map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener" aria-label="${r.nom} ${c.s('commun.nouvelOnglet')}">${r.nom}</a></li>`)}</ul>
    </div>
  </div>
  <div class="contact-table" id="formulaire">
    ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.alt'), priorite: true, classe: 'contact-fond', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <form class="formulaire carte-papier" data-courriel data-objet="${c.s('contact.formulaire.objet')}" novalidate action="mailto:${c.site.contact.email}" method="get" data-iris-centre data-effet="lettre">
      <h2 class="formulaire-titre">${f('titre')}</h2>
      <p class="formulaire-etapes">${f('etapes')}</p>
      <div class="champ"><label for="f-nom">${f('nom')}</label><input id="f-nom" name="nom" autocomplete="name" required aria-describedby="e-nom"><p class="champ-erreur" id="e-nom" hidden>${f('erreurNom')}</p></div>
      <div class="champ"><label for="f-structure">${f('structure')}</label><input id="f-structure" name="structure" autocomplete="organization"></div>
      <div class="champ-double">
        <div class="champ"><label for="f-type">${f('type')}</label>
          <select id="f-type" name="type">
            <option value="identite">${f('typeIdentite')}</option>
            <option value="edition">${f('typeEdition')}</option>
            <option value="illustration">${f('typeIllustration')}</option>
            <option value="powerpoint">${f('typePowerpoint')}</option>
            <option value="autre" selected>${f('typeAutre')}</option>
          </select></div>
        <div class="champ"><label for="f-echeance">${f('echeance')}</label><input id="f-echeance" name="echeance" autocomplete="off"></div>
      </div>
      <div class="champ"><label for="f-message">${f('message')}</label><textarea id="f-message" name="message" rows="4" required aria-describedby="e-message"></textarea><p class="champ-erreur" id="e-message" hidden>${f('erreurMessage')}</p></div>
      <p class="mention-donnees">${f('donnees')}</p>
      <button type="submit" class="bouton" data-survol="magnetique">${f('envoyer')}</button>
      <div class="courriel-pret" data-courriel-pret role="status" tabindex="-1" hidden>
        <p>${f('pret')}</p>
        <pre data-courriel-texte data-typo-ignorer></pre>
        <button type="button" class="bouton bouton--contour" data-copier data-copie="${c.s('contact.formulaire.copie')}">${f('copier')}</button>
      </div>
    </form>
  </div>
</section>

<section class="carte" id="carte">
  <div class="conteneur carte-grille">
    <div>
      ${titre(c, 'contact.carte', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('contact.carte.texte')}</p>
      <p class="carte-aide" data-anime><span class="aide-tactile">${c.t('contact.carte.aide')}</span><span class="aide-souris">${c.t('contact.carte.aideSouris')}</span></p>
      <ul class="lieux" data-anime="cascade">${c.donnees.lieux.map((l, i) => html`<li><button type="button" class="lieu" data-lieu="${i}" aria-pressed="false"><strong>${l.nom}</strong> <span>${l.projets.map((s) => P[s].titre).join(' · ')}</span></button></li>`)}</ul>
    </div>
    <figure class="carte-figure" data-visuel>
      <svg class="carte-svg" viewBox="0 0 690 640" role="img" aria-labelledby="carte-legende" data-fx="trace">
        <path class="carte-contour" d="${chemin}" data-fx-trait/>
        ${c.donnees.lieux.map((l, i) => { const [x, y] = xy([l.lat, l.lon]); return brut(`<g class="lieu-point${l.principal ? ' lieu-point--principal' : ''}" data-point="${i}" data-superpose><circle cx="${x}" cy="${y}" r="${l.principal ? 11 : 8}"/></g>`); })}
      </svg>
      <figcaption id="carte-legende">${c.t('contact.carte.legende')}</figcaption>
    </figure>
  </div>
</section>
`;
};
