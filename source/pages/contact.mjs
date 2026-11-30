/* Contact : outil d'abord. Un formulaire qui prépare un vrai e-mail (mailto prérempli, rien n'est envoyé par le site),
   les coordonnées, les réseaux, et une carte schématique des lieux de ses projets. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre } from '../gabarits/commun.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

export default (c) => {
  const P = Object.fromEntries(c.donnees.projets.map((p) => [p.slug, p]));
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
  <div class="conteneur">
    <div class="tete-section">
      ${titre(c, 'contact.carte', { attrs: 'data-anime="lignes"' })}
      <p data-anime>${c.t('contact.carte.texte')}</p>
    </div>
    <ul class="lieux-grille" data-anime="cascade">${c.donnees.lieux.map((l) => html`<li class="lieu-carte">
      <p class="lieu-nom"><span class="lieu-point" aria-hidden="true"></span>${l.nom}</p>
      <ul class="lieu-projets">${l.projets.slice(0, 3).map((s) => html`<li><a href="${c.url('projets', '', `projet=${s}`)}" data-libelle="${c.libelle('projets')}">
        ${c.media({ nom: P[s].images[0].nom, alt: P[s].images[0].alt, classe: 'media--oeuvre', sizes: '120px' })}
        <span>${P[s].titre}</span></a></li>`)}</ul>
    </li>`)}</ul>
  </div>
</section>
`;
};
