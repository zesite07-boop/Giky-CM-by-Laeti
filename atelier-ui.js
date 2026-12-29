/* Atelier : écrans et actions (attributs data-at, séparés du reste de l'application). */
(function (root) {
  'use strict';
  root.CMAtelierUI = function (x) {
    const A = root.CMAtelier, esc = x.esc;
    const E = () => x.etat().atelier;
    const sel = { cas: null, brief: null, cand: null, liv: 'etude', livB: 'interne', prepCand: '', piste: 'social', round: 'rh', idx: 0, cache: true, filtre: 'actives', langue: 'fr' };
    const trouve = (liste, id) => liste.find(o => o.id === id) || liste[0] || null;
    const casActif = () => trouve(E().cas, sel.cas), briefActif = () => trouve(E().briefs, sel.brief);
    const opts = (liste, v) => liste.map(([k, n]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(n)}</option>`).join('');
    const champ = (groupe, f, v) => {
      const [k, lib, n, aide, max] = f, id = `at-${groupe}-${k}`;
      return `<div class="champ"><label for="${id}">${esc(lib)}</label>${n > 1 ? `<textarea id="${id}" rows="${n}" maxlength="${max}" data-at-champ="${groupe}.${k}" placeholder="${esc(aide)}">${esc(v)}</textarea>` : `<input id="${id}" type="text" maxlength="${max}" data-at-champ="${groupe}.${k}" placeholder="${esc(aide)}" value="${esc(v)}">`}</div>`;
    };
    const bouton = (act, lib, cls, extra) => `<button type="button" class="bouton ${cls || ''}" data-at="${act}" ${extra || ''}>${lib}</button>`;
    const choisir = (act, liste, actif, nom) => liste.length > 1 ? `<div class="champ"><label for="at-sel-${act}">Fiche affichée</label><select id="at-sel-${act}" data-at-sel="${act}">${opts(liste.map(o => [o.id, nom(o)]), actif.id)}</select></div>` : '';
    const onglets = (act, liste, v) => `<div class="at-choix" role="group">${liste.map(([k, n]) => `<button type="button" class="puce-fav ${k === v ? 'active' : ''}" aria-pressed="${k === v}" data-at="${act}" data-v="${k}">${esc(n)}</button>`).join('')}</div>`;
    const jauge = c => `<p class="at-jauge"><strong>${c.pct} % prêt</strong><span class="at-piste"><span data-w="${c.pct}"></span></span><span class="petit">${c.manque.length ? 'Il manque : ' + esc(c.manque.join(', ')) : 'Complet.'}</span></p>`;
    const rendu = l => `<article class="at-livrable papier"><h3>${esc(l.titre)}</h3>${l.mention ? `<p class="at-mention">${esc(l.mention)}</p>` : ''}${l.blocs.length ? l.blocs.map(b => `<h4>${esc(b.titre)}</h4>${b.lignes.map(t => `<p>${esc(t)}</p>`).join('')}`).join('') : '<p class="petit">Le document se remplit pendant que tu écris.</p>'}</article>`;
    const actionsDoc = () => `<div class="actions">${bouton('copier', 'Copier le texte', 'primaire')}${bouton('telecharger', 'Télécharger (.txt)')}${bouton('imprimer', 'Imprimer ou PDF')}${bouton('copier-ia', 'Faire critiquer par l’IA')}</div>`;

    /* ---- Études de cas ---- */
    const exemples = () => `<div class="at-choix">${A.exemplesCas().map((e, i) => bouton('cas-exemple', 'Cas d’entraînement : ' + esc(e.nom), '', `data-i="${i}"`)).join('')}</div>`;
    function resultatEtude() {
      const c = casActif(); if (!c) return '';
      return jauge(A.completudeCas(c)) + rendu(A.livrableCas(c, sel.liv));
    }
    function outilEtude() {
      const c = casActif();
      const tete = '<p class="petit">Remplis les cases : l’étude de cas, la proposition au prospect et le résumé d’entretien s’écrivent tout seuls.</p>';
      if (!c) return `${tete}<div class="actions">${bouton('cas-neuf', 'Nouvelle étude de cas', 'primaire')}</div><p class="petit">Ou entraîne-toi d’abord sur un cas fictif :</p>${exemples()}`;
      return `${tete}${choisir('cas', E().cas, c, o => o.client || 'Sans nom')}<div class="actions">${bouton('cas-neuf', 'Nouvelle', '')}${bouton('supprimer', 'Supprimer', 'discret', 'data-type="cas"')}</div>
        <details class="bloc-plie"><summary>Cas d’entraînement fictifs</summary>${exemples()}</details>
        <div class="champ"><label for="at-cas-mode">Type</label><select id="at-cas-mode" data-at-champ="cas.mode">${opts(A.MODES_CAS, c.mode)}</select></div>
        ${A.CHAMPS_CAS.slice(0, 7).map(f => champ('cas', f, c[f[0]])).join('')}
        <fieldset class="at-chiffres"><legend>Chiffres (${c.mode === 'reel' ? 'avant et après' : 'départ et objectif'})</legend>${c.chiffres.map((m, i) => `<div class="at-ligne">${[['nom', 'Indicateur'], ['avant', 'Avant'], ['apres', c.mode === 'reel' ? 'Après' : 'Objectif']].map(([k, n]) => `<input type="text" aria-label="${n} ${i + 1}" placeholder="${n}" maxlength="${k === 'nom' ? 80 : 20}" ${k === 'nom' ? '' : 'inputmode="decimal"'} data-at-chiffre="${i}.${k}" value="${esc(m[k])}">`).join('')}${bouton('chiffre-moins', '×', 'discret', `data-i="${i}" aria-label="Retirer l’indicateur ${i + 1}"`)}</div>`).join('')}${c.chiffres.length < 8 ? bouton('chiffre-plus', 'Ajouter un chiffre') : ''}</fieldset>
        ${A.CHAMPS_CAS.slice(7).map(f => champ('cas', f, c[f[0]])).join('')}
        <h3>Le livrable</h3>${onglets('liv', [['etude', 'Étude de cas (portfolio)'], ['proposition', 'Proposition prospect'], ['resume', 'Résumé entretien']], sel.liv)}
        <div id="resultat-etude">${resultatEtude()}</div>${actionsDoc()}<div class="actions">${bouton('cas-vers-brief', 'En faire un brief')}</div>`;
    }
    /* ---- Briefs ---- */
    function resultatBrief() {
      const b = briefActif(); if (!b) return '';
      return jauge(A.completudeBrief(b)) + rendu(A.livrableBrief(b, sel.livB));
    }
    function outilBrief() {
      const b = briefActif();
      const tete = '<p class="petit">Un brief clair évite les allers-retours. La jauge dit ce qui manque avant envoi.</p>';
      if (!b) return `${tete}<div class="actions">${bouton('brief-neuf', 'Nouveau brief', 'primaire')}</div>`;
      return `${tete}${choisir('brief', E().briefs, b, o => o.titre || o.client || 'Sans nom')}<div class="actions">${bouton('brief-neuf', 'Nouveau')}${bouton('supprimer', 'Supprimer', 'discret', 'data-type="brief"')}</div>
        ${A.CHAMPS_BRIEF.map(f => champ('brief', f, b[f[0]])).join('')}
        <h3>Le livrable</h3>${onglets('livb', [['interne', 'Brief complet (client)'], ['createur', 'Version créateur']], sel.livB)}
        <div id="resultat-brief">${resultatBrief()}</div>${actionsDoc()}`;
    }
    /* ---- Candidatures ---- */
    function outilCandidatures() {
      const liste = E().candidatures, auj = x.auj();
      const vues = liste.filter(c => sel.filtre === 'toutes' || !['refus', 'abandon'].includes(c.statut));
      const nb = s => liste.filter(c => s.includes(c.statut)).length;
      const inp = (c, k, lib, type, max) => `<div><label for="at-${k}-${c.id}">${lib}</label><input id="at-${k}-${c.id}" type="${type}" maxlength="${max || 500}" data-at-cand="${c.id}.${k}" value="${esc(c[k])}"></div>`;
      const slc = (c, k, lib, l) => `<div><label for="at-${k}-${c.id}">${lib}</label><select id="at-${k}-${c.id}" data-at-cand="${c.id}.${k}">${opts(l, c[k])}</select></div>`;
      return `<p class="petit">Une ligne par poste. Après un envoi, la relance est proposée à J+7.</p>
        <div class="kpis"><div class="kpi"><span>Envoyées</span><strong>${liste.filter(c => c.date).length}</strong></div><div class="kpi"><span>En cours</span><strong>${nb(['envoyee', 'relance', 'rh', 'manager', 'direction'])}</strong></div><div class="kpi"><span>Entretiens</span><strong>${nb(['rh', 'manager', 'direction'])}</strong></div></div>
        <div class="actions">${bouton('cand-neuf', 'Ajouter un poste', 'primaire')}${liste.length ? bouton('cand-csv', 'Exporter (CSV)') : ''}</div>
        ${liste.length ? onglets('filtre', [['actives', 'En cours'], ['toutes', 'Toutes']], sel.filtre) : '<p class="petit">Aucune candidature pour l’instant.</p>'}
        <div class="at-liste">${vues.map(c => {
          const s = A.suite(c, auj), al = A.alerteSalaire(c), nomS = (A.STATUTS.find(y => y[0] === c.statut) || [])[1];
          return `<details class="at-fiche" data-at-fiche="${c.id}" ${sel.cand === c.id ? 'open' : ''}><summary><strong>${esc(c.entreprise || 'Entreprise ?')}</strong> <span>${esc(c.poste || 'Poste ?')}</span> <span class="puce">${esc(nomS)}</span>${s ? `<span class="pastille-kit ${s.retard ? 'retard' : s.due ? 'jour' : ''}">${esc(s.libelle)} : ${esc(x.dateFr(s.date))}</span>` : ''}</summary>
            <div class="calcul-champs deux">${inp(c, 'entreprise', 'Entreprise', 'text', 120)}${inp(c, 'poste', 'Intitulé du poste', 'text', 120)}${slc(c, 'piste', 'Piste', A.PISTES)}${slc(c, 'pays', 'Pays', A.PAYS)}${slc(c, 'statut', 'Statut', A.STATUTS)}${inp(c, 'date', 'Envoyée le', 'date')}${inp(c, 'prochaine', 'Prochaine date (relance, entretien)', 'date')}${inp(c, 'salaire', 'Salaire annuel annoncé', 'text', 20)}${inp(c, 'lien', 'Lien de l’annonce', 'url')}</div>
            <div class="champ"><label for="at-notes-${c.id}">Notes (contact, version du CV envoyée…)</label><textarea id="at-notes-${c.id}" rows="3" maxlength="1000" data-at-cand="${c.id}.notes">${esc(c.notes)}</textarea></div>
            ${al ? `<p class="at-mention">${esc(al)}</p>` : ''}<div class="actions">${bouton('cand-entretien', 'Préparer l’entretien', 'primaire', `data-id="${c.id}"`)}${c.lien ? `<a class="bouton" href="${esc(c.lien)}" target="_blank" rel="noopener noreferrer">Voir l’annonce</a>` : ''}${bouton('supprimer', 'Supprimer', 'discret', `data-type="cand" data-id="${c.id}"`)}</div></details>`;
        }).join('')}</div>`;
    }
    /* ---- Entretiens ---- */
    function prep(cree) {
      const k = A.clePrep(sel.prepCand, sel.piste, sel.round);
      let p = E().prep[k];
      if (!p) { p = { reponses: ['', '', '', ''], notes: [0, 0, 0, 0] }; if (cree) E().prep[k] = p; }
      return p;
    }
    function consigne() {
      const c = E().candidatures.find(y => y.id === sel.prepCand), p = prep(false);
      return A.consigneSimulation({ entreprise: c && c.entreprise, poste: c && c.poste, piste: sel.piste, round: sel.round, langue: sel.langue, reponses: p.reponses });
    }
    function outilEntretien() {
      const cands = E().candidatures, c = cands.find(y => y.id === sel.prepCand);
      if (!c) sel.prepCand = ''; else sel.piste = c.piste;
      const qs = A.questions(sel.piste, sel.round), i = sel.idx = Math.min(sel.idx, qs.length - 1), q = qs[i], p = prep(false);
      const pretes = p.notes.slice(0, qs.length).filter(n => n === 3).length;
      return `<p class="petit">1. Prépare tes réponses ici. 2. Lance la simulation : un assistant IA joue le recruteur.</p>
        <div class="calcul-champs deux"><div><label for="at-prep-cand">Poste visé</label><select id="at-prep-cand" data-at-sel="prep">${opts([['', 'Entraînement libre'], ...cands.map(y => [y.id, `${y.entreprise || '?'} · ${y.poste || '?'}`])], sel.prepCand)}</select></div>
        ${sel.prepCand ? '' : `<div><label for="at-prep-piste">Type de poste</label><select id="at-prep-piste" data-at-sel="piste">${opts(A.PISTES, sel.piste)}</select></div>`}</div>
        ${onglets('round', A.ROUNDS, sel.round)}
        <p class="at-jauge"><strong>Question ${i + 1} sur ${qs.length}</strong><span class="petit">${pretes} réponse${pretes > 1 ? 's' : ''} prête${pretes > 1 ? 's' : ''}</span></p>
        <div class="at-question"><h3>${esc(q[0])}</h3><p lang="en" class="petit">En anglais : ${esc(q[1])}</p>
          <p>${sel.cache ? bouton('indice', 'Voir ce que le recruteur vérifie', 'discret') : `<strong>Il vérifie :</strong> ${esc(q[2])}`}</p>
          <label for="at-reponse">Ta réponse, en mots-clés</label><textarea id="at-reponse" rows="5" maxlength="1200" data-at-rep="${i}">${esc(p.reponses[i])}</textarea>
          ${onglets('noter', [['1', 'À retravailler'], ['2', 'Moyen'], ['3', 'Prête']], String(p.notes[i]))}</div>
        <div class="actions">${i > 0 ? bouton('q-prec', '← Précédente') : ''}${i < qs.length - 1 ? bouton('q-suiv', 'Suivante →', 'primaire') : ''}${bouton('copier-prep', 'Copier ma fiche')}</div>
        <section class="at-simu"><h3>Simulation avec un recruteur IA</h3>
          <p class="petit">Le bouton copie tout : poste, tour, questions et tes mots-clés. Ouvre un assistant, colle, réponds à l’écrit ou en vocal. Tape « bilan » pour finir.</p>
          <div class="champ"><label for="at-prep-langue">Langue de l’entretien</label><select id="at-prep-langue" data-at-sel="langue">${opts([['fr', 'Français'], ['en', 'Anglais']], sel.langue)}</select></div>
          <div class="actions">${bouton('simuler', 'Lancer la simulation (copier)', 'primaire')}<a class="bouton" href="https://claude.ai/new" target="_blank" rel="noopener noreferrer">Ouvrir Claude</a><a class="bouton" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">Ouvrir ChatGPT</a></div></section>
        <p class="petit">Mise en situation à choix : <button type="button" class="lien-action" data-at="scenarios">les 3 manches d’entretien simulé</button> (univers Creative manager).</p>`;
    }
    /* ---- IA ---- */
    function contexte() {
      const b = briefActif(), c = casActif();
      if (x.etat().outil === 'brief' && b) return A.texteLivrable(A.livrableBrief(b, sel.livB));
      if (x.etat().outil === 'etude' && c) return A.texteLivrable(A.livrableCas(c, sel.liv));
      return '[colle ton contexte, sans nom de client]';
    }
    function outilIa() {
      const carte = p => `<article class="at-prompt"><h4>${esc(p[2])}</h4><p class="petit">${esc(p[3])}</p><details class="bloc-plie"><summary>Voir la consigne</summary><p class="at-consigne">${esc(p[4].replace('{contexte}', '[colle ton contexte, sans nom de client]'))}</p></details><div class="actions">${bouton('prompt', 'Copier', 'primaire', `data-id="${p[0]}"`)}</div></article>`;
      return `<p class="petit">Copie une consigne, colle-la dans l’assistant IA de ton choix, remplace les crochets.</p>
        ${['Apprendre', 'Travailler'].map(g => `<h3>${g === 'Apprendre' ? 'Pour te former' : 'Pour ton travail'}</h3><div class="at-prompts">${A.PROMPTS.filter(p => p[1] === g).map(carte).join('')}</div>`).join('')}
        <h3>Une routine légère</h3><ul class="liste-simple">${A.ROUTINE.map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        <h3>Garde-fous</h3><ul class="liste-simple">${A.GARDE_FOUS.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`;
    }
    /* Alertes des candidatures, pour l'accueil et les outils. */
    function carte() {
      const auj = x.auj(), l = E().candidatures.map(c => ({ c, s: A.suite(c, auj) })).filter(o => o.s && o.s.due);
      if (!l.length) return '';
      return `<section class="alertes-carte" role="region" aria-label="Candidatures à suivre"><h2><span class="al-point" aria-hidden="true"></span>${l.length > 1 ? l.length + ' candidatures à suivre' : 'Une candidature à suivre'}</h2><ul class="alertes-liste">${l.slice(0, 3).map(o => `<li>${esc(o.c.entreprise || 'Entreprise ?')} : ${esc(o.s.libelle)} (${esc(x.dateFr(o.s.date))})</li>`).join('')}</ul><div class="actions"><button class="bouton primaire" data-action="outil" data-outil="candidatures">Ouvrir mes candidatures</button></div></section>`;
    }

    /* ---- Actions ---- */
    const docCourant = () => {
      if (x.etat().outil === 'brief') { const b = briefActif(); return b && A.livrableBrief(b, sel.livB); }
      const c = casActif(); return c && A.livrableCas(c, sel.liv);
    };
    async function copier(t, msg) {
      try { await navigator.clipboard.writeText(t); x.toast(msg); }
      catch (_) { x.telecharger(t, 'text/plain;charset=utf-8', 'texte-a-copier.txt'); x.toast('Copie impossible ici : le texte est téléchargé.'); }
    }
    const montrer = () => { const el = document.getElementById('panneau-outil'); if (el) el.scrollIntoView(); };
    const plein = (liste, max) => { if (liste.length < max) return false; x.toast(`${max} fiches au maximum : supprime les anciennes.`); return true; };
    const nouveauCas = base => { if (plein(E().cas, 40)) return; const c = Object.assign({ id: x.id(), mode: 'simulation', chiffres: [{ nom: '', avant: '', apres: '' }] }, Object.fromEntries(A.CHAMPS_CAS.map(f => [f[0], ''])), base); delete c.nom; E().cas.unshift(c); sel.cas = c.id; };
    const nouveauBrief = base => { if (plein(E().briefs, 40)) return false; const b = Object.assign({ id: x.id() }, Object.fromEntries(A.CHAMPS_BRIEF.map(f => [f[0], ''])), base); E().briefs.unshift(b); sel.brief = b.id; return true; };
    document.addEventListener('click', async e => {
      const b = e.target.closest('[data-at]'); if (!b) return;
      const a = b.dataset.at, v = b.dataset.v;
      if (a === 'scenarios') { x.etat().domaine = 'crea'; return x.ouvrir('scenarios'); }
      if (a === 'cas-neuf') { nouveauCas({}); return x.render('#at-cas-client'); }
      if (a === 'cas-exemple') { nouveauCas(A.exemplesCas()[Number(b.dataset.i)]); x.render('#at-cas-idee'); return x.toast('Cas fictif chargé. À toi : l’idée, les actions, les rôles.'); }
      if (a === 'brief-neuf') { nouveauBrief({}); return x.render('#at-brief-client'); }
      if (a === 'cas-vers-brief') {
        const c = casActif(); if (!c) return;
        if (!nouveauBrief({ client: c.client, titre: c.client, contexte: c.contexte, objectif: c.objectif, cible: c.cible, message: c.idee.slice(0, 300), livrables: c.actions.slice(0, 1200), budget: c.budget, mesure: c.chiffres.filter(m => m.nom).map(m => m.nom).join(', ') })) return;
        x.etat().outil = 'brief'; x.render(); montrer(); return x.toast('Brief prérempli. Complète ce que la jauge signale.');
      }
      if (a === 'chiffre-plus') { const c = casActif(); if (c && c.chiffres.length < 8) c.chiffres.push({ nom: '', avant: '', apres: '' }); return x.render(`[data-at-chiffre="${c.chiffres.length - 1}.nom"]`); }
      if (a === 'chiffre-moins') { const c = casActif(); c.chiffres.splice(Number(b.dataset.i), 1); return x.render('[data-at="chiffre-plus"]'); }
      if (a === 'liv') { sel.liv = v; return x.render(`[data-at="liv"][data-v="${v}"]`); }
      if (a === 'livb') { sel.livB = v; return x.render(`[data-at="livb"][data-v="${v}"]`); }
      if (a === 'filtre') { sel.filtre = v; return x.render(`[data-at="filtre"][data-v="${v}"]`); }
      if (a === 'copier') { const d = docCourant(); if (d) copier(A.texteLivrable(d), 'Texte copié.'); return; }
      if (a === 'telecharger') { const d = docCourant(); if (d) x.telecharger(A.texteLivrable(d), 'text/plain;charset=utf-8', (d.titre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase() || 'livrable') + '.txt'); return; }
      if (a === 'imprimer') { document.body.classList.add('impression-atelier'); window.print(); setTimeout(() => document.body.classList.remove('impression-atelier'), 500); return; }
      if (a === 'copier-ia') { const p = A.PROMPTS.find(y => y[0] === 'critique'); copier(p[4].replace('{contexte}', contexte()), 'Consigne copiée avec ton document. Retire le nom du client avant de la coller.'); return; }
      if (a === 'prompt') { const p = A.PROMPTS.find(y => y[0] === b.dataset.id); if (p) copier(p[4].replace('{contexte}', '[colle ton contexte, sans nom de client]'), 'Consigne copiée.'); return; }
      if (a === 'cand-neuf') { if (plein(E().candidatures, 200)) return; const c = { id: x.id(), entreprise: '', poste: '', piste: 'social', pays: 'ie', statut: 'reperee', date: '', prochaine: '', salaire: '', lien: '', notes: '' }; E().candidatures.unshift(c); sel.cand = c.id; return x.render(`#at-entreprise-${c.id}`); }
      if (a === 'cand-csv') return x.telecharger(A.csvCandidatures(E().candidatures), 'text/csv;charset=utf-8', 'mes-candidatures.csv');
      if (a === 'cand-entretien') { const c = E().candidatures.find(y => y.id === b.dataset.id); if (!c) return; sel.prepCand = c.id; sel.round = ['manager', 'direction'].includes(c.statut) ? c.statut : 'rh'; sel.idx = 0; sel.cache = true; x.etat().outil = 'entretien'; x.render(); return montrer(); }
      if (a === 'round') { sel.round = v; sel.idx = 0; sel.cache = true; return x.render(`[data-at="round"][data-v="${v}"]`); }
      if (a === 'indice') { sel.cache = false; return x.render('#at-reponse'); }
      if (a === 'noter') { prep(true).notes[sel.idx] = Number(v); return x.render(`[data-at="noter"][data-v="${v}"]`); }
      if (a === 'q-suiv' || a === 'q-prec') { sel.idx = Math.max(0, Math.min(3, sel.idx + (a === 'q-suiv' ? 1 : -1))); sel.cache = true; return x.render('#at-reponse'); }
      if (a === 'simuler') return copier(consigne(), 'Copié. Ouvre un assistant et colle.');
      if (a === 'copier-prep') {
        const c = E().candidatures.find(y => y.id === sel.prepCand);
        const t = [`Entretien ${c ? c.entreprise + ' · ' + c.poste : ''}`, ...A.ROUNDS.map(([r, n]) => { const p = E().prep[A.clePrep(sel.prepCand, sel.piste, r)]; return `\n${n.toUpperCase()}\n` + A.questions(sel.piste, r).map((q, i) => `- ${q[0]}\n  ${p && p.reponses[i] ? p.reponses[i] : '(à préparer)'}`).join('\n'); })].join('\n');
        return copier(t, 'Fiche d’entretien copiée.');
      }
      if (a === 'supprimer') {
        const type = b.dataset.type, cle = type === 'cas' ? 'cas' : type === 'brief' ? 'briefs' : 'candidatures';
        const id = type === 'cas' ? casActif().id : type === 'brief' ? briefActif().id : b.dataset.id;
        if (!(await x.confirmer('Supprimer cette fiche ?', 'Supprimer'))) return;
        E()[cle] = E()[cle].filter(y => y.id !== id);
        if (type === 'cand') for (const [r] of A.ROUNDS) delete E().prep[`${id}_${r}`];
        sel[type] = null; return x.render('#panneau-outil h2');
      }
    });
    /* La saisie met à jour l'état et l'aperçu, sans reconstruire la page (le curseur reste en place). */
    function apercu(zone) { const el = document.getElementById('resultat-' + zone); if (el) { el.innerHTML = zone === 'brief' ? resultatBrief() : resultatEtude(); x.largeurs(el); } }
    document.addEventListener('input', e => {
      const t = e.target, d = t.dataset || {};
      if (d.atChamp) { const [g, k] = d.atChamp.split('.'); const o = g === 'cas' ? casActif() : briefActif(); if (!o || t.tagName === 'SELECT') return; o[k] = t.value; x.sauver(); apercu(g === 'cas' ? 'etude' : 'brief'); }
      else if (d.atChiffre) { const [i, k] = d.atChiffre.split('.'); const c = casActif(); if (!c || !c.chiffres[i]) return; c.chiffres[i][k] = t.value; x.sauver(); apercu('etude'); }
      else if (d.atCand) { const [id, k] = d.atCand.split('.'); const c = E().candidatures.find(y => y.id === id); if (!c || t.tagName === 'SELECT' || t.type === 'date') return; c[k] = t.value; x.sauver(); }
      else if (d.atRep != null) { prep(true).reponses[Number(d.atRep)] = t.value; x.sauver(); }
    });
    document.addEventListener('change', e => {
      const t = e.target, d = t.dataset || {};
      if (d.atSel) {
        if (d.atSel === 'prep') { sel.prepCand = t.value; sel.idx = 0; sel.cache = true; }
        else if (d.atSel === 'piste') { sel.piste = t.value; sel.idx = 0; sel.cache = true; }
        else sel[d.atSel] = t.value;
        return x.render(`#${t.id}`);
      }
      if (d.atChamp === 'cas.mode') { const c = casActif(); c.mode = t.value === 'reel' ? 'reel' : 'simulation'; return x.render('#at-cas-mode'); }
      if (d.atCand && (t.tagName === 'SELECT' || t.type === 'date')) {
        const [id, k] = d.atCand.split('.'); const c = E().candidatures.find(y => y.id === id); if (!c) return;
        c[k] = t.value; sel.cand = id;
        if (k === 'statut' && t.value !== 'reperee' && !['abandon'].includes(t.value) && !c.date) c.date = x.auj();
        if (k === 'statut') c.prochaine = '';
        return x.render(`#${t.id}`);
      }
    });
    document.addEventListener('toggle', e => { const d = e.target.dataset; if (d && d.atFiche) { if (e.target.open) sel.cand = d.atFiche; else if (sel.cand === d.atFiche) sel.cand = null; } }, true);

    return { outils: { etude: [outilEtude, resultatEtude], brief: [outilBrief, resultatBrief], candidatures: [outilCandidatures, () => ''], entretien: [outilEntretien, () => ''], ia: [outilIa, () => ''] }, carte };
  };
}(typeof globalThis !== 'undefined' ? globalThis : this));
