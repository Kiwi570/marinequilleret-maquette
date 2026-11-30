/* Effets propres à Marine Quilleret (le socle gère l'ouverture, les transitions, l'en-tête, les mesures et la bibliothèque
   d'effets). Effets du plan : coloriage (intro), table (travaux posés sur la table de l'accueil), teinte (le fond prend la
   couleur du projet), crayonne (mot entouré au crayon), croquis (le trait devient couleur), ruban-clients, ruban-travaux,
   polaroids. Plus : filtres et visionneuse des projets, formulaire qui prépare un e-mail, carte des lieux. */
import { demarrer, boucle, quand, versObjet, suivre, lacher, rafraichir } from './socle/index.js?v=1';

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

/* Du croquis à l'image : le trait s'efface de gauche à droite, la couleur apparaît dessous. */
function croquis() {
  $$('[data-effet="croquis"]').forEach((cadre, i) => {
    const images = $('.croquis-images', cadre);
    gsap.fromTo(cadre, { '--p': 0 }, { '--p': 1, ease: 'none', scrollTrigger: { trigger: images, start: `top ${82 - i * 4}%`, end: `top ${30 - i * 4}%`, scrub: 0.6 } });
  });
}

/* Les travaux posés sur la table de l'accueil : ils flottent doucement et s'écartent quand on descend. */
let progresTable = 0;
function table() {
  const zone = $('[data-effet="table"]');
  if (!zone) return;
  const cartes = $$('.hero-carte', zone);
  const vitesses = [-90, -40, -130, -70, -20];
  const rot = [-5, 4, -1.5, 6, -4];
  ST.create({ trigger: zone, start: 'top top', end: 'bottom top', onUpdate: (s) => { progresTable = s.progress; }, onRefresh: (s) => { progresTable = s.progress; } });
  quand('pret', () => {
    boucle(zone, (dt, t) => {
      cartes.forEach((c, i) => {
        const flotte = Math.sin(t * 0.8 + i * 1.3) * 9;
        gsap.set(c, { y: flotte + progresTable * vitesses[i], rotation: rot[i] + Math.sin(t * 0.6 + i) * 1.1 + progresTable * (i % 2 ? 4 : -4) });
      });
    });
  });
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
  gsap.fromTo(carte, { rotation: -1, y: 0 }, { rotation: 0.6, y: -24, ease: 'none', scrollTrigger: { trigger: carte.parentElement, start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* ----- Projets : filtres et visionneuse ----- */
function projets() {
  const grille = $('.projets-grille');
  const donnees = $('#donnees-projets');
  if (!grille || !donnees) return;
  const P = JSON.parse(donnees.textContent);
  const items = $$('.projet', grille);
  const compte = $('[data-compte]');
  const boutons = $$('[data-filtre]');
  const appliquer = (f, maj = true) => {
    if (!boutons.some((b) => b.dataset.filtre === f)) f = 'tous';
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    let n = 0;
    items.forEach((li) => { const ok = f === 'tous' || li.dataset.cats.split(' ').includes(f); li.classList.toggle('filtre-cache', !ok); if (ok) n++; });
    if (compte) compte.textContent = String(n);
    if (maj) {
      const u = new URL(location.href);
      if (f === 'tous') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f);
      history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      if (gsap) gsap.fromTo($$('.projet:not(.filtre-cache)', grille), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, ease: 'power2.out', clearProps: 'transform,opacity' });
      rafraichir && rafraichir();
      const haut = $('#liste').getBoundingClientRect().top;
      if (haut < 0) $('#liste').scrollIntoView({ block: 'start' });
    }
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre)));
  appliquer(new URLSearchParams(location.search).get('filtre') || 'tous', false);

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
    $('[data-v-meta]', v).textContent = p.annee;
    $('[data-v-client]', v).textContent = p.client;
    $('[data-v-annee]', v).textContent = p.annee;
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
  const changerProjet = (d) => { const visibles = P.map((p, i) => i).filter((i) => !items[i].classList.contains('filtre-cache')); const k = visibles.indexOf(courant); ouvrir(P[visibles[(k + d + visibles.length) % visibles.length]].slug); };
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
  /* Carte : un lieu choisi dans la liste fait grossir son point, et inversement. */
  const lieux = $$('[data-lieu]'), points = $$('[data-point]');
  if (!lieux.length) return;
  const activer = (i) => {
    lieux.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.lieu === i)));
    points.forEach((p) => p.classList.toggle('actif', +p.dataset.point === i));
  };
  lieux.forEach((b) => {
    b.addEventListener('click', () => activer(+b.dataset.lieu));
    if (souris) b.addEventListener('mouseenter', () => activer(+b.dataset.lieu));
  });
  if (gsap) {
    gsap.fromTo(points.map((p) => p.firstElementChild), { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.12, clearProps: 'transform', scrollTrigger: { trigger: '.carte-svg', start: 'top 70%' } });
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
