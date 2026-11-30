/* Page 404 : la page « s'est effacée », gomme et copeaux de crayon. */
import { html } from '../../outils/gabarit.mjs';
import { titre } from '../gabarits/commun.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="page-ouverture page-ouverture--scindee introuvable" id="debut">
  <div class="ouverture-texte">
    ${titre(c, 'introuvable', { niveau: 'h1', attrs: 'data-anime="lignes"' })}
    <p class="ouverture-intro" data-anime>${c.t('introuvable.texte')}</p>
    <p class="ouverture-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('projets', { classe: 'bouton bouton--contour', texte: c.t('introuvable.projets') })}</p>
    <p class="info-cle" data-info-cle data-anime>${c.t('commun.metier')} · ${c.t('commun.ville')}</p>
  </div>
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), priorite: true, classe: 'ouverture-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
</section>
`;
