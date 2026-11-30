/* Effets propres à Marine Quilleret (le socle gère l'ouverture, les transitions, l'en-tête, les mesures et la bibliothèque
   d'effets). Effets du plan : coloriage (intro), table (travaux posés sur la table de l'accueil), teinte (le fond prend la
   couleur du projet), crayonne (mot entouré au crayon), croquis (le trait devient couleur), ruban-clients, ruban-travaux,
   polaroids. Plus : filtres et visionneuse des projets, formulaire qui prépare un e-mail, carte des lieux. */
import { demarrer, boucle, quand, versObjet, suivre, lacher, rafraichir } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const souris = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Mot entouré au crayon : le trait se dessine pendant que le titre traverse l'écran. */
function crayonne() {
  $$('[data-effet="crayonne"]').forEach((el) => {
    if (el.closest('.page-ouverture, .hero')) return; /* premier écran : dessiné à l'ouverture */
    gsap.fromTo(el, { '--trait': 0 }, { '--trait': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 55%', scrub: 0.5 } });
  });
}
function crayonnePremierEcran(tl, t) {
  const el = $('.page-ouverture [data-effet="crayonne"]');
  if (!el) return;
  if (tl) tl.fromTo(el, { '--trait': 0 }, { '--trait': 1, duration: 0.7, ease: 'power2.inOut' }, t);
  else gsap.fromTo(el, { '--trait': 0 }, { '--trait': 1, duration: 0.7, ease: 'power2.inOut', delay: t });
}

/* Le fond de la sélection prend la couleur du projet qui passe au milieu de l'écran (positions gardées, pas de mesure
   pendant le défilement). */
function teinte() {
  const section = $('[data-effet="teinte"]');
  if (!section) return;
  const cartes = $$('.choix', section);
  const reperes = cartes.map((c) => ST.create({ trigger: c, start: 'top 60%' }));
  const poser = (self) => {
    const y = self.scroll();
    let courant = null;
    reperes.forEach((r, i) => { if (y >= r.start) courant = cartes[i]; });
    const couleur = courant ? courant.dataset.teinte : '';
    if (section.dataset.couleur !== couleur) {
      section.dataset.couleur = couleur;
      if (couleur) section.style.setProperty('--teinte-section', couleur); else section.style.removeProperty('--teinte-section');
    }
  };
  ST.create({ trigger: section, start: 'top bottom', end: 'bottom top', onUpdate: poser, onRefresh: poser });
}

/* Du croquis à l'image : on tire le crayon pour révéler la couleur sous le trait (au doigt, à la souris, au clavier).
   Au premier passage, le défilement amorce le geste jusqu'à la moitié ; dès qu'on touche le crayon, il nous appartient. */
function croquis() {
  const cadre = $('[data-effet="croquis"]');
  const donnees = $('#donnees-croquis');
  if (!cadre || !donnees) return;
  const paires = JSON.parse(donnees.textContent);
  const zone = $('.croquis-images', cadre), poignee = $('.croquis-poignee', cadre);
  const imgTrait = $('.croquis-trait img', cadre), imgCouleur = $('.croquis-couleur img', cadre);
  const etat = { p: 0, touche: false };
  const poser = (p) => {
    etat.p = Math.max(0, Math.min(1, p));
    cadre.style.setProperty('--p', etat.p.toFixed(4));
    const v = Math.round(etat.p * 100);
    poignee.setAttribute('aria-valuenow', String(v)); poignee.setAttribute('aria-valuetext', `${v} %`);
  };
  const amorce = gsap.to(etat, { p: 0.55, ease: 'none', paused: true, onUpdate: () => { if (!etat.touche) poser(etat.p); } });
  ST.create({ trigger: zone, start: 'top 85%', end: 'top 30%', scrub: 0.6, animation: amorce });
  const prendre = () => { if (!etat.touche) { etat.touche = true; amorce.scrollTrigger && amorce.scrollTrigger.disable(false); } };
  let rect = null, actif = false;
  const depuis = (e) => poser((e.clientX - rect.left) / rect.width);
  zone.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    rect = zone.getBoundingClientRect(); actif = true; prendre();
    zone.setPointerCapture(e.pointerId); depuis(e); zone.classList.add('en-main');
  });
  zone.addEventListener('pointermove', (e) => { if (actif) depuis(e); });
  const lacherZone = () => { actif = false; zone.classList.remove('en-main'); };
  zone.addEventListener('pointerup', lacherZone);
  zone.addEventListener('pointercancel', lacherZone);
  poignee.addEventListener('keydown', (e) => {
    const pas = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05 }[e.key];
    if (pas !== undefined) { e.preventDefault(); prendre(); poser(etat.p + pas); }
    else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); prendre(); poser(e.key === 'End' ? 1 : 0); }
  });
  const src = (n, w) => `/assets/images/${n}-${w}.webp`;
  const changer = (img, nom, l, alt) => {
    img.removeAttribute('srcset');
    img.src = src(nom, l.find((w) => w >= 480) || l.at(-1));
    img.srcset = l.map((w) => `${src(nom, w)} ${w}w`).join(', ');
    img.alt = alt;
  };
  $$('[data-paire]').forEach((b) => b.addEventListener('click', () => {
    const k = +b.dataset.paire, pa = paires.at(k);
    $$('[data-paire]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    changer(imgTrait, pa.trait, pa.lt, pa.altTrait);
    changer(imgCouleur, pa.couleur, pa.lc, pa.altCouleur);
    $('[data-croquis-nom]', cadre).textContent = pa.nom;
    prendre();
    poser(0);
    gsap.to(etat, { p: 0.55, duration: 1.1, ease: 'power2.inOut', delay: 0.15, onUpdate: () => poser(etat.p) });
  }));
  poser(0);
}

/* Les travaux posés sur la table de l'accueil : ils flottent, s'écartent quand on descend, et on les attrape pour
   les poser ailleurs (souris, doigt en glissant sur le côté). Un clic sans geste ouvre toujours le projet. */
let progresTable = 0;
function table() {
  const zone = $('[data-effet="table"]');
  if (!zone) return;
  const cartes = $$('.hero-carte', zone);
  const vitesses = [-90, -40, -130, -70, -20];
  const rot = [-5, 4, -1.5, 6, -4];
  const etats = cartes.map(() => ({ dx: 0, dy: 0, vx: 0, vy: 0, penche: 0, prise: false }));
  let z = 10;
  ST.create({ trigger: zone, start: 'top top', end: 'bottom top', onUpdate: (s) => { progresTable = s.progress; }, onRefresh: (s) => { progresTable = s.progress; } });
  cartes.forEach((carte, i) => {
    const e = etats.at(i);
    let x0 = 0, y0 = 0, dx0 = 0, dy0 = 0, dernier = null, bouge = false, bornes = null;
    carte.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const z0 = zone.getBoundingClientRect(), r = carte.getBoundingClientRect();
      bornes = { gx: z0.left - r.left - r.width * 0.3, dx: z0.right - r.right + r.width * 0.3, hy: z0.top - r.top - r.height * 0.3, by: z0.bottom - r.bottom + r.height * 0.3 };
      x0 = ev.clientX; y0 = ev.clientY; dx0 = e.dx; dy0 = e.dy; bouge = false; dernier = { x: ev.clientX, y: ev.clientY, t: performance.now() };
      carte.setPointerCapture(ev.pointerId);
      e.prise = true; e.vx = 0; e.vy = 0;
    });
    carte.addEventListener('pointermove', (ev) => {
      if (!e.prise) return;
      const mx = ev.clientX - x0, my = ev.clientY - y0;
      if (!bouge && Math.hypot(mx, my) > 6) { bouge = true; carte.classList.add('en-main'); carte.style.zIndex = String(++z); zone.classList.add('table-touchee'); }
      if (!bouge) return;
      e.dx = Math.max(dx0 + bornes.gx, Math.min(dx0 + bornes.dx, dx0 + mx));
      e.dy = Math.max(dy0 + bornes.hy, Math.min(dy0 + bornes.by, dy0 + my));
      const t = performance.now(), dt = Math.max(8, t - dernier.t) / 1000;
      e.vx = (ev.clientX - dernier.x) / dt; e.vy = (ev.clientY - dernier.y) / dt;
      e.penche = Math.max(-10, Math.min(10, e.vx / 120));
      dernier = { x: ev.clientX, y: ev.clientY, t };
    });
    const lacherCarte = () => {
      if (!e.prise) return;
      e.prise = false;
      carte.classList.remove('en-main');
      if (bouge) { carte.dataset.deplacee = '1'; setTimeout(() => { delete carte.dataset.deplacee; }, 0); }
    };
    carte.addEventListener('pointerup', lacherCarte);
    carte.addEventListener('pointercancel', () => { e.prise = false; carte.classList.remove('en-main'); });
    /* Après un geste, le relâchement ne vaut pas un clic. */
    carte.addEventListener('click', (ev) => { if (carte.dataset.deplacee || carte.classList.contains('vient-de-bouger')) { ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);
    carte.addEventListener('pointerup', () => { if (bouge) { carte.classList.add('vient-de-bouger'); setTimeout(() => carte.classList.remove('vient-de-bouger'), 60); } });
  });
  const ranger = $('[data-ranger]', zone);
  ranger && ranger.addEventListener('click', () => { etats.forEach((e) => { gsap.to(e, { dx: 0, dy: 0, duration: 0.8, ease: 'power3.inOut' }); }); zone.classList.remove('table-touchee'); });
  quand('pret', () => {
    /* Invitation au jeu : la carte de droite glisse un peu, puis revient. */
    gsap.to(etats.at(3), { dx: -26, dy: 8, duration: 0.55, ease: 'power2.out', delay: 0.7, yoyo: true, repeat: 1 });
    boucle(zone, (dt, t) => {
      cartes.forEach((c, i) => {
        const e = etats.at(i);
        if (!e.prise) {
          e.dx += e.vx * dt * 0.35; e.dy += e.vy * dt * 0.35;
          const amorti = Math.exp(-dt * 6); e.vx *= amorti; e.vy *= amorti;
          e.penche *= Math.exp(-dt * 5);
        }
        const flotte = Math.sin(t * 0.8 + i * 1.3) * 9;
        gsap.set(c, { x: e.dx, y: e.dy + flotte + progresTable * vitesses.at(i), rotation: rot.at(i) + Math.sin(t * 0.6 + i) * 1.1 + e.penche + progresTable * (i % 2 ? 4 : -4) });
      });
    });
  });
}

/* Plein écran : les deux mots s'écartent puis s'effacent, l'illustration reste seule. */
function pleinMots() {
  const mots = $('.plein-mots');
  if (!mots) return;
  gsap.fromTo(mots, { opacity: 1 }, { opacity: 0, ease: 'none', scrollTrigger: { trigger: mots.closest('[data-fx="plein-ecran"]'), start: 'top+=30% top', end: 'top+=55% top', scrub: 0.4 } });
}

/* Polaroïds du portrait : les petits travaux tournent légèrement autour de la photo pendant le défilement. */
function polaroids() {
  const zone = $('[data-effet="polaroids"]');
  if (!zone) return;
  gsap.fromTo('.polaroid--a', { rotation: -8, y: 0 }, { rotation: -14, y: -40, ease: 'none', scrollTrigger: { trigger: zone, start: 'top top', end: 'bottom top', scrub: 0.6 } });
  gsap.fromTo('.polaroid--b', { rotation: 7, y: 0 }, { rotation: 12, y: -70, ease: 'none', scrollTrigger: { trigger: zone, start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* Contact : la carte du formulaire, posée sur l'enveloppe, se redresse doucement quand on descend. */
function lettre() {
  const carte = $('[data-effet="lettre"]');
  if (!carte) return;
  gsap.fromTo(carte, { y: 0 }, { y: -24, ease: 'none', scrollTrigger: { trigger: carte.parentElement, start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* ----- Projets : filtres et visionneuse ----- */
function projets() {
  const grille = $('.projets-grille');
  const donnees = $('#donnees-projets');
  if (!grille || !donnees) return;
  const P = JSON.parse(donnees.textContent);
  const items = $$('.projet', grille);
  const parSlug = new Map(items.map((li) => [li.id.replace('projet-', ''), li]));
  const annees = $$('.annee', grille);
  const compte = $('[data-compte]');
  const bMetier = $$('button[data-filtre]'), bSecteur = $$('button[data-secteur]');
  const choix = { filtre: 'tous', secteur: 'tous' };
  const appliquer = (maj = true) => {
    if (!bMetier.some((b) => b.dataset.filtre === choix.filtre)) choix.filtre = 'tous';
    if (!bSecteur.some((b) => b.dataset.secteur === choix.secteur)) choix.secteur = 'tous';
    bMetier.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === choix.filtre)));
    bSecteur.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.secteur === choix.secteur)));
    let n = 0;
    const vus = new Set();
    items.forEach((li) => {
      const ok = (choix.filtre === 'tous' || li.dataset.cats.split(' ').includes(choix.filtre)) && (choix.secteur === 'tous' || li.dataset.secteur === choix.secteur);
      li.classList.toggle('filtre-cache', !ok);
      if (ok) { n++; vus.add(li.dataset.groupe); }
    });
    annees.forEach((a) => a.classList.toggle('filtre-cache', !vus.has(a.dataset.annee)));
    if (compte) compte.textContent = String(n);
    if (maj) {
      const u = new URL(location.href);
      for (const k of ['filtre', 'secteur']) { if (choix[k] === 'tous') u.searchParams.delete(k); else u.searchParams.set(k, choix[k]); }
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      if (gsap) gsap.fromTo($$('.projet:not(.filtre-cache)', grille), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, ease: 'power2.out', clearProps: 'transform,opacity' });
      rafraichir && rafraichir();
      const haut = $('#liste').getBoundingClientRect().top;
      if (haut < 0) $('#liste').scrollIntoView({ block: 'start' });
    }
  };
  bMetier.forEach((b) => b.addEventListener('click', () => { choix.filtre = b.dataset.filtre; appliquer(); }));
  bSecteur.forEach((b) => b.addEventListener('click', () => { choix.secteur = b.dataset.secteur; appliquer(); }));
  const q = new URLSearchParams(location.search);
  choix.filtre = q.get('filtre') || 'tous'; choix.secteur = q.get('secteur') || 'tous';
  appliquer(false);

  /* Visionneuse. */
  const v = $('[data-visionneuse]');
  const img = document.createElement('img');
  img.dataset.vImg = ''; img.decoding = 'async'; img.alt = '';
  let imgPosee = false;
  let courant = -1, image = 0, retour = null;
  const src = (im, w) => `/assets/images/${im.nom}-${w}.webp`;
  const montrer = () => {
    if (!imgPosee) { $('[data-v-cadre]', v).append(img); imgPosee = true; }
    const p = P[courant], im = p.images[image];
    const l = im.l.length ? im.l : [960];
    img.src = src(im, l.find((w) => w >= 960) || l[l.length - 1]);
    img.srcset = l.map((w) => `${src(im, w)} ${w}w`).join(', ');
    img.sizes = '(max-width: 760px) 92vw, 60vw';
    img.alt = im.alt;
    $('[data-v-pos]', v).textContent = `${image + 1} / ${p.images.length}`;
    $$('[data-v-vignettes] button', v).forEach((b, i) => b.setAttribute('aria-current', String(i === image)));
    const multi = p.images.length > 1;
    $('[data-v-prec]', v).hidden = !multi; $('[data-v-suiv]', v).hidden = !multi;
    if (gsap) gsap.fromTo(img, { opacity: 0, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
  };
  const remplir = () => {
    const p = P[courant];
    $('[data-v-titre]', v).textContent = p.titre;
    $('[data-v-meta]', v).textContent = p.annee || p.client;
    $('[data-v-client]', v).textContent = p.client;
    $('[data-v-annee]', v).textContent = p.annee;
    $('[data-v-annee]', v).parentElement.hidden = !p.annee;
    $('[data-v-role]', v).textContent = p.role;
    $('[data-v-credit]', v).textContent = p.credit || '';
    $('[data-v-credit-bloc]', v).hidden = !p.credit;
    $('[data-v-desc]', v).textContent = p.desc;
    const type = p.cats.includes('powerpoint') ? 'powerpoint' : p.cats[0];
    $('[data-v-contact]', v).setAttribute('href', `/contact?type=${type}`);
    const ul = $('[data-v-vignettes]', v);
    ul.replaceChildren(...p.images.map((im, i) => {
      const li = document.createElement('li'), b = document.createElement('button'), t = document.createElement('img');
      b.type = 'button'; b.setAttribute('aria-label', im.alt); t.src = src(im, im.l[0] || 480); t.alt = ''; t.loading = 'lazy';
      b.append(t); b.addEventListener('click', () => { image = i; montrer(); }); li.append(b); return li;
    }));
  };
  const ouvrir = (slug, depuis) => {
    const i = P.findIndex((p) => p.slug === slug);
    if (i < 0) return;
    const deja = !v.hidden;
    courant = i; image = 0; remplir(); montrer();
    if (!deja) {
      retour = depuis || document.activeElement;
      v.hidden = false;
      document.documentElement.classList.add('defilement-bloque');
      suivre(v);
      if (gsap) gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      $('[data-v-fermer]', v).focus();
    }
    const u = new URL(location.href); u.searchParams.set('projet', slug);
    history.replaceState(history.state, '', u.pathname + u.search);
  };
  const fermer = () => {
    if (v.hidden) return;
    v.hidden = true;
    document.documentElement.classList.remove('defilement-bloque');
    lacher(v);
    const u = new URL(location.href); u.searchParams.delete('projet');
    history.replaceState(history.state, '', u.pathname + u.search);
    const carte = $(`[data-projet="${P[courant].slug}"]`);
    (retour && document.contains(retour) ? retour : carte)?.focus();
  };
  const changerImage = (d) => { const n = P[courant].images.length; image = (image + d + n) % n; montrer(); };
  const changerProjet = (d) => {
    const visibles = items.filter((li) => !li.classList.contains('filtre-cache')).map((li) => li.id.replace('projet-', ''));
    if (!visibles.length) return;
    const k = visibles.indexOf(P[courant].slug);
    ouvrir(visibles.at((k + d + visibles.length) % visibles.length));
  };
  $$('[data-projet]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(a.dataset.projet, a); }));
  $('[data-v-fermer]', v).addEventListener('click', fermer);
  $('[data-v-prec]', v).addEventListener('click', () => changerImage(-1));
  $('[data-v-suiv]', v).addEventListener('click', () => changerImage(1));
  $$('[data-v-projet]', v).forEach((b) => b.addEventListener('click', () => changerProjet(+b.dataset.vProjet)));
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    else if (e.key === 'ArrowLeft') changerImage(-1);
    else if (e.key === 'ArrowRight') changerImage(1);
    else if (e.key === 'Tab') {
      const f = $$('button:not([hidden]), a[href]', v).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  let x0 = null;
  $('.v-scene', v).addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  $('.v-scene', v).addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) changerImage(dx < 0 ? 1 : -1); x0 = null; });
  window.addEventListener('pageshow', (e) => { if (e.persisted && !v.hidden) fermer(); });
  const demande = new URLSearchParams(location.search).get('projet');
  if (demande) quand('pret', () => ouvrir(demande));
}

/* ----- Contact : formulaire qui prépare l'e-mail, type prérempli, carte des lieux ----- */
function contact() {
  const form = $('[data-courriel]');
  if (form) {
    const type = new URLSearchParams(location.search).get('type');
    const choix = $('#f-type', form);
    if (type && choix && [...choix.options].some((o) => o.value === type)) choix.value = type;
    const pret = $('[data-courriel-pret]', form);
    const verifier = (champ, msg) => {
      const ok = champ.value.trim().length > 0;
      champ.setAttribute('aria-invalid', String(!ok));
      $(`#${msg}`, form).hidden = ok;
      return ok;
    };
    let envoi = false;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (envoi) return;
      const okNom = verifier($('#f-nom', form), 'e-nom'), okMsg = verifier($('#f-message', form), 'e-message');
      if (!okNom || !okMsg) { (okNom ? $('#f-message', form) : $('#f-nom', form)).focus(); return; }
      envoi = true;
      const bouton = $('button[type="submit"]', form);
      bouton.disabled = true;
      const val = (id) => $(id, form).value.trim();
      const typeTexte = choix.options[choix.selectedIndex].text;
      const objet = `${form.dataset.objet || 'Demande de devis'} : ${typeTexte}`;
      const corps = [`Bonjour Marine,`, '', val('#f-message'), '', `Type de projet : ${typeTexte}`, val('#f-echeance') ? `Échéance souhaitée : ${val('#f-echeance')}` : '', '', val('#f-nom') + (val('#f-structure') ? `, ${val('#f-structure')}` : '')].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
      $('[data-courriel-texte]', form).textContent = `À : mquilleret@gmail.com\nObjet : ${objet}\n\n${corps}`;
      pret.hidden = false;
      pret.focus();
      rafraichir && rafraichir();
      window.location.href = `mailto:mquilleret@gmail.com?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
      setTimeout(() => { envoi = false; bouton.disabled = false; }, 2500);
    });
    const copier = $('[data-copier]', form);
    copier?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText($('[data-courriel-texte]', form).textContent); copier.textContent = copier.dataset.copie; } catch {}
    });
  }
}

/* ----- Intro et ouvertures ----- */
function heroDepart() {
  return { lettres: $$('.hero-hello .lettre'), lignes: $$('.hero-ligne'), autres: $$('.hero-apparait') };
}
function jouerHero(tl, t) {
  const h1 = $('.hero-titre');
  if (!h1) return;
  const { lettres, lignes, autres } = heroDepart();
  tl.set(h1, { opacity: 1 }, t)
    .fromTo(lettres, { scaleY: 0.1, scaleX: 0.7, opacity: 0 }, { scaleY: 1, scaleX: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(2.2)' }, t)
    .fromTo(lignes, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, t + 0.2)
    .fromTo(autres, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power3.out' }, t + 0.3);
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    crayonne();
    teinte();
    croquis();
    table();
    polaroids();
    pleinMots();
    lettre();
    projets();
    contact();
  },
  /* Intro (< 3 s) : « Hello ! » au trait se colorie au crayon (hachures, puis couleur), puis le crayon glisse
     jusqu'au travail du centre de la table et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo('.hello-hachures', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6 }, 0.1)
      .fromTo('.hello-couleur', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6 }, 0.4)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 }, 0.15)
      .to('.ouverture-hello, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 1.0);
    versObjet(tl, { a: 1.0 });
    jouerHero(tl, 1.55);
    crayonnePremierEcran(tl, 1.7);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    const { lettres, lignes, autres } = heroDepart();
    gsap.set([$('.hero-titre'), ...lettres, ...lignes, ...autres].filter(Boolean), { opacity: 1, y: 0, scaleX: 1, scaleY: 1 });
    const el = $('.page-ouverture [data-effet="crayonne"]');
    if (el) gsap.set(el, { '--trait': 1 });
  },
  arrivee() {
    if (!gsap) return;
    if ($('.hero-titre')) { const tl = gsap.timeline(); jouerHero(tl, 0.1); }
    crayonnePremierEcran(null, 0.35);
  },
});
