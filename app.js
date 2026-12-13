/* Encre — moteur du parcours (aucun serveur : tout reste dans le navigateur). */
{
  const vue = document.getElementById('vue');
  const PLAN = window.PLAN;
  window.MODULES = window.MODULES || {};
  const DATA = window.MODULES;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const melange = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const pct = x => Math.round(x * 100) + ' %';
  const dessin = (nom, cls) => `<svg viewBox="0 0 64 64" class="${cls || 'ic'}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${(window.DESSINS || {})[nom] || ''}</svg>`;

  /* ---------- Progression enregistrée dans le navigateur ---------- */
  const CLE = 'encre-francais-v1';
  let etat = { modules: {}, oeuvres: {}, horsBac: {}, brouillons: {}, test: null };
  try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.modules) etat = Object.assign(etat, s); } catch (e) { /* stockage indisponible */ }
  let stockageOk = true;
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (e) { stockageOk = false; } };
  const suivi = id => (etat.modules[id] = etat.modules[id] || { acts: {}, final: null });
  const valide = id => { const m = etat.modules[id]; return !!(m && m.final != null && m.final >= 0.7); };
  /* Mon parcours : chaque module compte pour le bac, sauf si l'élève le range en culture générale.
     Dans un module d'œuvres, une activité liée à une autre œuvre que celle de la classe devient un bonus. */
  etat.horsBac = etat.horsBac || {};
  etat.brouillons = etat.brouillons || {};
  const dansBac = id => !etat.horsBac[id];
  const actDansBac = (id, a) => {
    if (a.oeuvre == null) return true;
    const objet = a.objet != null ? a.objet : DATA[id] && DATA[id].objet;
    const choix = etat.oeuvres[objet];
    return choix == null || choix === a.oeuvre;
  };
  const avancement = id => {
    const d = DATA[id], m = etat.modules[id];
    if (!d || !m) return 0;
    const acts = d.activites.filter(a => actDansBac(id, a));
    return acts.length ? acts.filter(a => m.acts[a.id] && m.acts[a.id].fait).length / acts.length : 0;
  };
  const indexDe = id => PLAN.findIndex(p => p.id === id);

  /* ---------- Chargement des modules : un fichier par module ---------- */
  let attente = PLAN.length;
  PLAN.forEach(p => {
    const s = document.createElement('script');
    s.src = 'module-' + p.id + '.js';
    s.onload = s.onerror = () => { attente--; if (attente === 0) route(); };
    document.body.appendChild(s);
  });

  /* ---------- Compte à rebours ---------- */
  const jours = iso => {
    const [y, m, d] = iso.split('-').map(Number);
    const auj = new Date(); auj.setHours(0, 0, 0, 0);
    return Math.round((new Date(y, m - 1, d) - auj) / 86400000);
  };

  /* ---------- Installer l'appli ---------- */
  let invite = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invite = e; document.querySelectorAll('[data-installer]').forEach(b => b.hidden = false); });
  addEventListener('appinstalled', () => { invite = null; document.querySelectorAll('[data-installer]').forEach(b => b.hidden = true); });
  const blocInstaller = () => `
    <section class="installer" id="installer">
      ${dessin('telephone', 'ic grand')}
      <div>
        <h2>Installer l'appli sur ton téléphone</h2>
        <p>Encre s'installe comme une application : une icône sur ton écran d'accueil, en plein écran, et ça marche sans réseau une fois ouvert une première fois.</p>
        <p><button class="btn principal" data-installer ${invite ? '' : 'hidden'}>Installer l'appli</button></p>
        <div class="deux">
          <div><h3>iPhone, iPad</h3><ol><li>Ouvre le site dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> (le carré avec une flèche vers le haut).</li><li>Choisis <b>Sur l'écran d'accueil</b>, puis <b>Ajouter</b>.</li></ol></div>
          <div><h3>Android</h3><ol><li>Ouvre le site dans <b>Chrome</b>.</li><li>Touche le menu <b>⋮</b> en haut à droite.</li><li>Choisis <b>Installer l'application</b> (ou <b>Ajouter à l'écran d'accueil</b>).</li></ol></div>
        </div>
        <p class="patience"><b>Patience :</b> l'installation peut prendre de 2 à 10 minutes, le temps que le téléphone prépare l'appli et télécharge tous les modules. Ne relance pas l'installation et reste connecté, en wifi de préférence. L'icône apparaît ensuite toute seule sur l'écran d'accueil.</p>
      </div>
    </section>`;

  /* ---------- Respirer : une minute pour faire redescendre la pression ---------- */
  let minuteur = null;
  function respirer() {
    const d = document.getElementById('respire');
    d.hidden = false;
    const t = d.querySelector('[data-r-texte]'), rond = d.querySelector('.rond');
    let cycle = 0;
    const etape = () => {
      if (cycle >= 6) { t.textContent = 'Bravo. Tu peux reprendre, tranquillement.'; rond.className = 'rond'; return; }
      t.textContent = 'Inspire par le nez…'; rond.className = 'rond gonfle';
      minuteur = setTimeout(() => {
        t.textContent = 'Souffle lentement par la bouche…'; rond.className = 'rond';
        minuteur = setTimeout(() => { cycle++; etape(); }, 6000);
      }, 4000);
    };
    clearTimeout(minuteur); etape();
    d.querySelector('[data-r-fermer]').focus();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-respirer]')) respirer();
    if (e.target.closest('[data-r-fermer]')) { clearTimeout(minuteur); document.getElementById('respire').hidden = true; }
    if (e.target.closest('[data-installer]') && invite) { invite.prompt(); invite.userChoice.finally(() => { invite = null; }); }
  });

  /* ---------- Accueil ---------- */
  function vueAccueil() {
    const dispo = PLAN.filter(p => DATA[p.id]);
    const mesModules = PLAN.filter(p => dansBac(p.id));
    const nbValides = mesModules.filter(p => valide(p.id)).length;
    const j = jours(window.DATES.ecrit);
    const familles = [...new Set(PLAN.map(p => p.famille))];
    const carte = p => {
      const ok = !!DATA[p.id], a = avancement(p.id), v = valide(p.id);
      const bac = dansBac(p.id);
      const etiquette = !ok ? 'Bientôt' : v ? 'Validé' : !bac ? 'Culture G' : a > 0 ? 'En cours' : 'À découvrir';
      const inner = `${dessin(p.dessin)}<span class="c-txt"><b>${esc(p.titre)}</b><span>${esc(p.resume)}</span>
        ${ok ? `<span class="barre"><i style="width:${Math.round(a * 100)}%"></i></span>` : ''}</span>
        <span class="pastille ${v ? 'ok' : ''}">${etiquette}</span>`;
      return ok ? `<a class="carte-m ${bac ? '' : 'bonus'}" href="#${p.id}">${inner}</a>` : `<div class="carte-m bientot ${bac ? '' : 'bonus'}">${inner}</div>`;
    };
    const conseil = etat.test ? `<p class="petit">Ton test conseille de commencer par : ${etat.test.conseil.map(id => { const p = PLAN[indexDe(id)]; return p ? `<a href="#${p.id}">${esc(p.titre)}</a>` : ''; }).join(', ') || 'ce que tu veux, tout va bien'}.</p>` : '';
    vue.innerHTML = `
      <section class="hero">
        <div>
          <h1>Le bac de français, sans paniquer</h1>
          <p>Méthodes pas à pas, jeux, quiz et fiches mémo pour l'épreuve anticipée de français en première technologique. À ton rythme, dans l'ordre que tu veux.</p>
          <div class="chiffres">
            ${j > 0 ? `<div><b>J-${j}</b><span>avant l'écrit, le 15 juin 2027</span></div>` : ''}
            <div><b>${nbValides}/${mesModules.length}</b><span>modules de ton parcours validés</span></div>
          </div>
          <div class="rangee">
            <a class="btn principal" href="#test">${dessin('test', 'hp')}${etat.test ? 'Refaire le test' : 'Faire le test de départ'}</a>
            <button class="btn" data-respirer>${dessin('respire', 'hp')}Je stresse : respirer 1 minute</button>
          </div>
          ${conseil}
        </div>
        ${window.DESSIN_ACCUEIL}
      </section>
      <section class="mes-oeuvres">
        <div class="titre-ic">${dessin('oeuvres', 'ic grand')}<div><h2>Mon parcours</h2><p>Ton professeur ne traite pas toutes les œuvres. Choisis celles de ta classe et les modules que tu travailles pour le bac. Tout le reste demeure ouvert, en culture générale : tu peux le faire quand tu veux, ça ne compte pas dans ta progression.</p></div></div>
        <h3>Mes œuvres de l'année</h3>
        <div class="grille-o">${window.OEUVRES.map((o, i) => `
          <label><span>${esc(o.objet)}</span>
            <select data-oeuvre="${i}"><option value="">Je ne sais pas encore</option>${o.liste.map((t, k) => `<option value="${k}" ${String(etat.oeuvres[i]) === String(k) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>
          </label>`).join('')}</div>
        <h3 class="espace">Les modules que je travaille pour le bac</h3>
        <p class="petit">Décoche un module pour le ranger en culture générale. Par exemple, si tu as déjà choisi le commentaire, la contraction et l'essai peuvent devenir un bonus.</p>
        <div class="coches">${PLAN.map(p => `<label class="coche"><input type="checkbox" data-bac="${p.id}" ${dansBac(p.id) ? 'checked' : ''}><span>${esc(p.titre)}</span></label>`).join('')}</div>
      </section>
      ${familles.map(f => `<section class="famille"><h2>${esc(f)}</h2><div class="grille">${PLAN.filter(p => p.famille === f).map(carte).join('')}</div></section>`).join('')}
      ${blocInstaller()}
      ${stockageOk ? '' : '<p class="petit">Ton navigateur n\'enregistre pas la progression (navigation privée ?).</p>'}
      ${dispo.length < PLAN.length ? `<p class="petit">${dispo.length} module${dispo.length > 1 ? 's' : ''} en ligne sur ${PLAN.length}. Les autres arrivent bientôt.</p>` : ''}`;
    vue.querySelectorAll('[data-oeuvre]').forEach(s => s.onchange = () => {
      if (s.value === '') delete etat.oeuvres[s.dataset.oeuvre]; else etat.oeuvres[s.dataset.oeuvre] = Number(s.value);
      sauver();
    });
    vue.querySelectorAll('[data-bac]').forEach(c => c.onchange = () => {
      if (c.checked) delete etat.horsBac[c.dataset.bac]; else etat.horsBac[c.dataset.bac] = true;
      sauver();
      const y = scrollY; vueAccueil(); scrollTo(0, y);
      const n = vue.querySelector(`[data-bac="${c.dataset.bac}"]`); if (n) n.focus();
    });
  }

  /* ---------- Test de positionnement ---------- */
  function vueTest() {
    const Q = window.POSITIONNEMENT || [];
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a></nav>
      <section class="entete">${dessin('test', 'ic grand')}<div><h1>Test de départ</h1>
      <p>${Q.length} questions, environ 5 minutes. Ce n'est pas une note : le test te dit par où commencer. Si tu ne sais pas, choisis au hasard, c'est fait pour ça.</p></div></section>
      <div id="zone" class="zone"></div>`;
    const erreurs = {};
    quiz(Q, document.getElementById('zone'), (score, rates) => {
      rates.forEach(q => { erreurs[q.module] = (erreurs[q.module] || 0) + 1; });
      const conseil = PLAN.map(p => p.id).filter(id => erreurs[id]);
      etat.test = { score, conseil, date: Date.now() };
      sauver();
      document.getElementById('zone').innerHTML = `<div class="fin">
        <h2>${Math.round(score * Q.length)} bonnes réponses sur ${Q.length}</h2>
        ${conseil.length ? `<p>Pour progresser vite, commence par ces modules :</p>
          <div class="grille">${conseil.map(id => { const p = PLAN[indexDe(id)]; return `<a class="carte-m" href="#${p.id}">${dessin(p.dessin)}<span class="c-txt"><b>${esc(p.titre)}</b><span>${esc(p.resume)}</span></span>${DATA[id] ? '' : '<span class="pastille">Bientôt</span>'}</a>`; }).join('')}</div>`
          : '<p>Tout juste ! Tu peux aller directement aux méthodes de l\'écrit et de l\'oral.</p>'}
        <p class="rangee"><a class="btn principal" href="#">Retour à l'accueil</a></p></div>`;
    }, false);
  }

  /* ---------- Page d'un module ---------- */
  function vueModule(id) {
    const p = PLAN[indexDe(id)], d = DATA[id];
    if (!d) { vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a></nav><h1>${esc(p.titre)}</h1><p>Ce module arrive bientôt.</p>`; return; }
    const m = suivi(id);
    const prochaine = d.activites.findIndex(a => actDansBac(id, a) && !(m.acts[a.id] && m.acts[a.id].fait));
    const ligne = (a, k) => {
      const s = m.acts[a.id];
      return `<li><a href="#${id}-act-${k}" class="${s && s.fait ? 'fait' : ''}"><span class="num">${s && s.fait ? '✓' : k + 1}</span><span>${esc(a.titre)}</span>${s && s.score != null ? `<span class="pastille ${s.score >= 0.7 ? 'ok' : ''}">${pct(s.score)}</span>` : ''}</a></li>`;
    };
    const bonus = d.activites.map((a, k) => [a, k]).filter(([a]) => !actDansBac(id, a));
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a> · ${esc(p.famille)}</nav>
      <section class="entete">${dessin(p.dessin, 'ic grand')}<div><h1>${esc(p.titre)}</h1><p>${esc(d.intro)}</p>
      ${m.final != null ? `<p><b>Bilan : ${pct(m.final)}</b> ${valide(id) ? '· module validé' : '· encore un effort, 70 % pour valider'}</p>` : ''}
      <p class="rangee"><a class="btn principal" href="#${id}-act-${prochaine < 0 ? 0 : prochaine}">${prochaine <= 0 ? (prochaine < 0 ? 'Tout revoir' : 'Commencer') : 'Continuer'}</a>
        <label class="coche"><input type="checkbox" data-bac-m ${dansBac(id) ? 'checked' : ''}><span>Je travaille ce module pour le bac</span></label></p>
      ${dansBac(id) ? '' : '<p class="petit">Ce module est rangé en culture générale : fais-le librement, il ne compte pas dans ta progression.</p>'}</div></section>
      <ol class="activites">${d.activites.map((a, k) => actDansBac(id, a) ? ligne(a, k) : '').join('')}</ol>
      ${bonus.length ? `<h2 class="espace">Pour ta culture générale</h2><p class="petit">Ces activités portent sur des œuvres que ta classe n'étudie pas. Elles sont en bonus, et tu peux changer tes œuvres dans « Mon parcours », sur l'accueil.</p>
        <ol class="activites bonus">${bonus.map(([a, k]) => ligne(a, k)).join('')}</ol>` : ''}`;
    vue.querySelector('[data-bac-m]').onchange = e => {
      if (e.target.checked) delete etat.horsBac[id]; else etat.horsBac[id] = true;
      sauver(); vueModule(id);
    };
  }

  /* ---------- Une activité ---------- */
  function vueActivite(id, k) {
    const p = PLAN[indexDe(id)], d = DATA[id];
    if (!d || !d.activites[k]) return vueModule(id);
    const a = d.activites[k], n = d.activites.length;
    vue.innerHTML = `<nav class="fil"><a href="#">Accueil</a> · <a href="#${id}">${esc(p.titre)}</a> · ${k + 1}/${n}</nav>
      <h1>${esc(a.titre)}</h1>${actDansBac(id, a) ? '' : '<p class="petit">Bonus de culture générale : cette œuvre n\'est pas celle de ta classe.</p>'}<p class="consigne">${esc(a.consigne || '')}</p>
      <div id="zone" class="zone"></div>
      <nav class="suite rangee">${k > 0 ? `<a class="btn discret" href="#${id}-act-${k - 1}">← Précédent</a>` : ''}
        <a class="btn discret" href="${k + 1 < n ? `#${id}-act-${k + 1}` : `#${id}`}">${k + 1 < n ? 'Passer →' : 'Retour au module'}</a></nav>`;
    const zone = document.getElementById('zone');
    const terminer = score => {
      const m = suivi(id);
      m.acts[a.id] = { fait: true, score: score == null ? null : score };
      if (a.final) m.final = Math.max(m.final || 0, score);
      sauver();
      const suite = k + 1 < n ? `<a class="btn principal" href="#${id}-act-${k + 1}">Activité suivante →</a>` : `<a class="btn principal" href="#${id}">Voir le module</a>`;
      const fin = document.createElement('div');
      fin.className = 'fin';
      fin.innerHTML = a.final
        ? `<h2>${pct(score)}</h2><p>${score >= 0.7 ? 'Module validé. Bravo, c\'est dans la poche !' : 'Pas encore 70 %. Relis la fiche mémo et retente : ça vient vite.'}</p><p class="rangee"><a class="btn principal" href="#">Retour à l'accueil</a><a class="btn" href="#${id}-act-${k}" data-refaire>Refaire</a></p>`
        : `<p class="rangee">${score != null ? `<b class="score">${pct(score)}</b>` : ''}${suite}</p>`;
      zone.appendChild(fin);
      const r = fin.querySelector('[data-refaire]'); if (r) r.onclick = e => { e.preventDefault(); vueActivite(id, k); };
      fin.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    /* Dans un bilan, les questions liées à une autre œuvre que celle de la classe sont retirées. */
    const act = Object.assign({}, a, { _cle: id + '-' + a.id }, a.questions ? { questions: a.questions.filter(q => actDansBac(id, q)) } : {});
    ({ lecon, cartes, association, qcm, surligneur, tri, fiche, ordre, atelier })[a.type](act, zone, terminer);
  }

  /* ---------- Types d'activités ---------- */
  function lecon(a, zone, terminer) {
    zone.innerHTML = `<div class="blocs">${a.blocs.map(b => `<section class="bloc">
      ${b.titre ? `<h3>${esc(b.titre)}</h3>` : ''}${b.texte ? `<p>${esc(b.texte)}</p>` : ''}
      ${b.liste ? `<ul>${b.liste.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}
      ${b.exemple ? `<blockquote>${esc(b.exemple).replace(/\n/g, '<br>')}</blockquote>` : ''}</section>`).join('')}</div>
      <p class="rangee"><button class="btn principal" data-lu>J'ai lu, je continue</button></p>`;
    zone.querySelector('[data-lu]').onclick = e => { e.target.closest('.rangee').remove(); terminer(null); };
  }

  function cartes(a, zone, terminer) {
    zone.innerHTML = `<div class="cartes">${a.items.map((c, i) => `<button class="carte" aria-pressed="false" data-i="${i}">
        <span class="recto">${c.svg ? dessin(c.svg, 'ic moyen') : ''}<b>${esc(c.recto)}</b><small>Touche pour retourner</small></span>
        <span class="verso"><b>${esc(c.recto)}</b><span>${esc(c.verso)}</span>${c.ex ? `<i>${esc(c.ex)}</i>` : ''}${c.effet ? `<span class="effet">Effet : ${esc(c.effet)}</span>` : ''}</span>
      </button>`).join('')}</div>
      <p class="rangee"><span class="petit" data-compte>0/${a.items.length} cartes retournées</span><button class="btn principal" data-fini>J'ai tout vu</button></p>`;
    const vus = new Set();
    zone.querySelectorAll('.carte').forEach(b => b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      vus.add(b.dataset.i);
      zone.querySelector('[data-compte]').textContent = `${vus.size}/${a.items.length} cartes retournées`;
    });
    zone.querySelector('[data-fini]').onclick = e => { e.target.closest('.rangee').remove(); terminer(null); };
  }

  function association(a, zone, terminer) {
    const gauche = melange(a.paires.map((p, i) => ({ t: p[0], i }))), droite = melange(a.paires.map((p, i) => ({ t: p[1], i })));
    zone.innerHTML = `<div class="assoc"><div>${gauche.map(x => `<button class="tuile" data-g="${x.i}">${esc(x.t)}</button>`).join('')}</div>
      <div>${droite.map(x => `<button class="tuile" data-d="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`;
    let choix = null, erreurs = 0, trouves = 0;
    zone.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      zone.querySelectorAll('[data-g]').forEach(x => x.classList.remove('choisi'));
      b.classList.add('choisi'); choix = b;
    });
    zone.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      if (!choix || b.disabled) return;
      if (choix.dataset.g === b.dataset.d) {
        [choix, b].forEach(x => { x.classList.remove('choisi'); x.classList.add('juste'); x.disabled = true; });
        choix = null; trouves++;
        if (trouves === a.paires.length) terminer(a.paires.length / (a.paires.length + erreurs));
      } else {
        erreurs++;
        b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
      }
    });
  }

  function quiz(questions, zone, surFin, avecPourquoi = true) {
    let i = 0, bons = 0;
    const rates = [];
    const montrer = () => {
      const q = questions[i];
      zone.innerHTML = `<div class="question"><p class="petit">Question ${i + 1} sur ${questions.length}</p>
        <h2>${esc(q.q)}</h2><div class="choix">${q.choix.map((c, k) => `<button class="tuile" data-k="${k}">${esc(c)}</button>`).join('')}</div>
        <div class="retour" aria-live="polite"></div></div>`;
      zone.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
        const k = Number(b.dataset.k), juste = k === q.ok;
        if (juste) bons++; else rates.push(q);
        zone.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (Number(x.dataset.k) === q.ok) x.classList.add('juste'); });
        if (!juste) b.classList.add('faux');
        const r = zone.querySelector('.retour');
        r.innerHTML = `<p class="${juste ? 'bien' : 'oups'}"><b>${juste ? 'Exact !' : 'Pas tout à fait.'}</b> ${avecPourquoi && q.pourquoi ? esc(q.pourquoi) : ''}</p>
          <button class="btn principal" data-suite>${i + 1 < questions.length ? 'Question suivante' : 'Voir le résultat'}</button>`;
        const s = r.querySelector('[data-suite]');
        s.focus();
        s.onclick = () => { i++; if (i < questions.length) montrer(); else surFin(bons / questions.length, rates); };
      });
    };
    montrer();
  }
  function qcm(a, zone, terminer) {
    quiz(a.final ? melange(a.questions) : a.questions, zone, score => {
      zone.innerHTML = `<p class="bilan-q">${Math.round(score * a.questions.length)} sur ${a.questions.length}</p>`;
      terminer(score);
    });
  }

  function surligneur(a, zone, terminer) {
    let m = 0, erreurs = 0, cibles = 0;
    const morceaux = texte => texte.split(/(\[\[.+?\]\])/).map(part => {
      if (part.startsWith('[[')) { cibles++; return `<button class="mot cible">${esc(part.slice(2, -2))}</button>`; }
      return part.split(' / ').map(ligne => ligne.split(/(\s+)/).map(w => /^\s*$/.test(w) ? w : `<button class="mot">${esc(w)}</button>`).join('')).join('<br>');
    }).join('');
    const manche = () => {
      const r = a.manches[m];
      cibles = 0;
      const html = morceaux(r.texte);
      zone.innerHTML = `<div class="surl"><p class="petit">Extrait ${m + 1} sur ${a.manches.length}</p>
        <h2>${dessin('surligneur', 'hp')} ${esc(r.cherche)}</h2>
        <blockquote class="texte">${html}</blockquote><p class="source">${esc(r.source)}</p>
        <div class="retour" aria-live="polite"></div></div>`;
      let trouves = 0;
      zone.querySelectorAll('.mot').forEach(b => b.onclick = () => {
        if (b.classList.contains('s')) return;
        if (b.classList.contains('cible')) {
          b.classList.add('s'); trouves++;
          if (trouves === cibles) {
            zone.querySelectorAll('.mot').forEach(x => x.disabled = true);
            const ret = zone.querySelector('.retour');
            ret.innerHTML = `<p class="bien"><b>Trouvé !</b> ${esc(r.bravo)}</p><button class="btn principal">${m + 1 < a.manches.length ? 'Extrait suivant' : 'Terminer'}</button>`;
            const s = ret.querySelector('button'); s.focus();
            s.onclick = () => { m++; if (m < a.manches.length) manche(); else { zone.innerHTML = ''; terminer(a.manches.length / (a.manches.length + erreurs / 2)); } };
          }
        } else {
          erreurs++;
          b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
        }
      });
    };
    manche();
  }

  function tri(a, zone, terminer) {
    zone.innerHTML = `<div class="tri"><div class="vrac">${melange(a.items.map((x, i) => ({ ...x, i }))).map(x => `<button class="tuile" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div>
      <div class="boites">${a.categories.map((c, k) => `<button class="boite" data-c="${k}"><b>${esc(c)}</b><span class="dedans"></span></button>`).join('')}</div>
      <p class="retour petit" aria-live="polite">Touche une figure, puis sa famille.</p></div>`;
    let choix = null, erreurs = 0, places = 0;
    const info = zone.querySelector('.retour');
    zone.querySelectorAll('.vrac .tuile').forEach(b => b.onclick = () => {
      zone.querySelectorAll('.vrac .tuile').forEach(x => x.classList.remove('choisi'));
      b.classList.add('choisi'); choix = b;
    });
    zone.querySelectorAll('.boite').forEach(bx => bx.onclick = () => {
      if (!choix) { info.textContent = 'Choisis d\'abord une figure en haut.'; return; }
      const item = a.items[choix.dataset.i];
      if (item.c === Number(bx.dataset.c)) {
        const t = document.createElement('span'); t.className = 'etiq'; t.textContent = item.t;
        bx.querySelector('.dedans').appendChild(t);
        choix.remove(); choix = null; places++;
        info.textContent = places < a.items.length ? 'Oui ! Continue.' : '';
        if (places === a.items.length) terminer(a.items.length / (a.items.length + erreurs));
      } else {
        erreurs++;
        info.textContent = `Non, « ${item.t} » ne va pas dans « ${a.categories[bx.dataset.c]} ». Réessaie.`;
        bx.classList.add('faux'); setTimeout(() => bx.classList.remove('faux'), 600);
      }
    });
  }

  function fiche(a, zone, terminer) {
    zone.innerHTML = `<div class="fiche">${a.sections.map(s => `<section><h3>${esc(s.titre)}</h3><dl>${s.lignes.map(l => `<dt>${esc(l[0])}</dt><dd>${esc(l[1])}</dd>`).join('')}</dl></section>`).join('')}</div>
      <p class="rangee"><button class="btn" data-imprimer>Imprimer la fiche</button><button class="btn principal" data-fini>C'est noté</button></p>`;
    zone.querySelector('[data-imprimer]').onclick = () => { try { window.print(); } catch (e) { /* impression indisponible ici */ } };
    zone.querySelector('[data-fini]').onclick = e => { e.target.closest('.rangee').querySelector('[data-fini]').remove(); terminer(null); };
  }

  /* Remettre dans l'ordre : on touche les étapes une à une, dans le bon ordre. */
  function ordre(a, zone, terminer) {
    zone.innerHTML = `<ol class="range"></ol><div class="vrac col">${melange(a.etapes.map((t, i) => ({ t, i }))).map(x => `<button class="tuile" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div>
      <p class="retour petit" aria-live="polite">Touche d'abord l'étape n° 1.</p>`;
    let n = 0, erreurs = 0;
    const liste = zone.querySelector('.range'), info = zone.querySelector('.retour');
    zone.querySelectorAll('.vrac .tuile').forEach(b => b.onclick = () => {
      if (Number(b.dataset.i) === n) {
        const li = document.createElement('li'); li.textContent = a.etapes[n]; liste.appendChild(li);
        b.remove(); n++;
        info.textContent = n < a.etapes.length ? `Oui ! Maintenant l'étape n° ${n + 1}.` : (a.bravo || 'Tout est dans l\'ordre.');
        if (n === a.etapes.length) terminer(a.etapes.length / (a.etapes.length + erreurs));
      } else {
        erreurs++;
        info.textContent = 'Pas encore celle-ci. Cherche ce qui vient juste après.';
        b.classList.add('faux'); setTimeout(() => b.classList.remove('faux'), 600);
      }
    });
  }

  /* Atelier d'écriture : l'élève écrit, voit son nombre de mots, puis compare avec un exemple. */
  const compterMots = t => {
    const propre = t.replace(/aujourd['’]hui/gi, 'aujourdhui').replace(/['’]/g, ' ');
    return (propre.match(/[^\s.,;:!?«»"()…–—]+/g) || []).length;
  };
  function atelier(a, zone, terminer) {
    const cle = a._cle || a.id;
    zone.innerHTML = `${a.texte ? `<blockquote class="texte-source">${a.texte.split('\n').map(esc).join('<br>')}</blockquote>${a.source ? `<p class="source">${esc(a.source)}</p>` : ''}` : ''}
      ${a.aide ? `<ul class="aide-liste">${a.aide.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      <label class="ecrire"><span>${esc(a.question || 'À toi d\'écrire')}</span>
      <textarea rows="${a.lignes || 8}" spellcheck="true" placeholder="Écris ici. Ton texte est gardé sur ton appareil."></textarea></label>
      <p class="compte petit" aria-live="polite"></p>
      <p class="rangee"><button class="btn" data-modele>Voir un exemple de réponse</button><button class="btn principal" data-fini>J'ai terminé</button></p>
      <div class="modele" hidden><h3>Un exemple possible</h3>${a.modele.split('\n').map(l => `<p>${esc(l)}</p>`).join('')}${a.apres ? `<p class="petit">${esc(a.apres)}</p>` : ''}</div>`;
    const ta = zone.querySelector('textarea'), c = zone.querySelector('.compte');
    ta.value = etat.brouillons[cle] || '';
    const maj = () => {
      const n = compterMots(ta.value);
      let msg = `${n} mot${n > 1 ? 's' : ''}`;
      if (a.mots) msg += n < a.mots[0] ? ` · vise entre ${a.mots[0]} et ${a.mots[1]} mots` : n > a.mots[1] ? ` · trop long : ${a.mots[1]} mots au maximum` : ' · dans la bonne fourchette';
      c.textContent = msg;
      c.className = 'compte petit' + (a.mots && n >= a.mots[0] && n <= a.mots[1] ? ' dans' : '');
    };
    ta.oninput = () => { etat.brouillons[cle] = ta.value; sauver(); maj(); };
    maj();
    zone.querySelector('[data-modele]').onclick = e => { zone.querySelector('.modele').hidden = false; e.target.remove(); };
    zone.querySelector('[data-fini]').onclick = e => { e.target.remove(); terminer(null); };
  }

  /* ---------- Aiguillage ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    const act = h.match(/^(.+)-act-(\d+)$/);
    if (h === 'test') vueTest();
    else if (act && indexDe(act[1]) >= 0) vueActivite(act[1], Number(act[2]));
    else if (indexDe(h) >= 0) vueModule(h);
    else { vueAccueil(); if (h === 'installer') { const s = document.getElementById('installer'); if (s) s.scrollIntoView(); } return; }
    scrollTo(0, 0);
  }
  addEventListener('hashchange', () => { if (attente === 0) route(); });
  if (!PLAN.length) route();

  /* ---------- Fonctionnement hors ligne (seulement sur le vrai site) ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* pas de mode hors ligne ici */ }
  }
}
