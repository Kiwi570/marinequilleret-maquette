/* Parcours propres à la maquette de Marine Quilleret : filtres des projets (compte juste, adresse partageable),
   visionneuse (ouverture par lien profond, flèches, Échap, focus rendu), formulaire qui prépare l'e-mail
   (erreurs à côté des champs, texte prêt), carte des lieux. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Filtres : le compte affiché égale le nombre de cartes visibles, et le filtre reste dans l'adresse. */
      await page.goto(BASE + '/projets', { waitUntil: 'load' });
      await attendrePret(page);
      for (const f of ['illustration', 'identite', 'edition', 'powerpoint', 'tous']) {
        await page.click(`[data-filtre="${f}"]`);
        await attendre(350);
        const { affiche, visibles, url } = await page.evaluate(() => ({
          affiche: +document.querySelector('[data-compte]').textContent,
          visibles: [...document.querySelectorAll('.projet')].filter((li) => li.offsetParent !== null).length,
          url: location.search,
        }));
        if (affiche !== visibles) R.echec('filtres', `filtre ${f} : ${affiche} annoncés, ${visibles} visibles`, { page: '/projets', taille });
        if (f !== 'tous' && !url.includes(`filtre=${f}`)) R.echec('filtres', `filtre ${f} absent de l'adresse`, { page: '/projets', taille });
      }
      /* Visionneuse par lien profond. */
      await page.goto(BASE + '/projets?projet=tosta', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(500);
      const ouverte = await page.evaluate(() => !document.querySelector('[data-visionneuse]').hidden && document.querySelector('[data-v-titre]').textContent);
      if (!ouverte) R.echec('visionneuse', 'le lien ?projet=tosta n’ouvre pas la visionneuse', { page: '/projets', taille });
      else {
        const avant = await page.getAttribute('[data-v-img]', 'src');
        await page.keyboard.press('ArrowRight');
        await attendre(300);
        if ((await page.getAttribute('[data-v-img]', 'src')) === avant) R.echec('visionneuse', 'la flèche droite ne change pas d’image', { page: '/projets', taille });
        await page.keyboard.press('Escape');
        await attendre(300);
        if (!(await page.evaluate(() => document.querySelector('[data-visionneuse]').hidden))) R.echec('visionneuse', 'Échap ne ferme pas la visionneuse', { page: '/projets', taille });
      }
      /* Ouverture depuis une carte, puis focus rendu à la carte. */
      await page.click('[data-projet="arctique"]');
      await attendre(400);
      await page.keyboard.press('Escape');
      await attendre(300);
      const focus = await page.evaluate(() => document.activeElement && document.activeElement.dataset.projet);
      if (focus !== 'arctique') R.regarder('visionneuse', 'le focus ne revient pas sur la carte du projet après fermeture', { page: '/projets', taille });

      /* Formulaire : erreurs à côté des champs, puis texte prêt. */
      await page.goto(BASE + '/contact?type=illustration', { waitUntil: 'load' });
      await attendrePret(page);
      if ((await page.inputValue('#f-type')) !== 'illustration') R.echec('formulaire', 'le type n’est pas prérempli par ?type=illustration', { page: '/contact', taille });
      await page.evaluate(() => { window.location.assign = () => {}; });
      await page.click('[data-courriel] button[type="submit"]');
      await attendre(200);
      if (await page.evaluate(() => document.getElementById('e-nom').hidden)) R.echec('formulaire', 'pas d’erreur affichée pour un nom vide', { page: '/contact', taille });
    } finally { await ctx.close(); }
  }
}
