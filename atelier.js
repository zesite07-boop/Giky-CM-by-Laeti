/* Atelier : études de cas, briefs, candidatures, préparation d'entretien et consignes IA.
   Calculs purs, sans réseau : tout reste dans le navigateur. */
(function (root, factory) {
  'use strict';
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.CMAtelier = data;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const ID_RE = /^[A-Za-z0-9_-]{1,40}$/, ISO_RE = /^\d{4}-\d{2}-\d{2}$/;
  const SEUIL_UK = 41700;

  /* [clé, libellé, lignes, aide, longueur max] */
  const CHAMPS_CAS = [
    ['client', 'Client ou prospect', 1, 'Ex. Studio Nébula (fictif)', 120],
    ['contexte', '1. Le point de départ', 3, 'Quel était le problème ou la demande ?', 1200],
    ['objectif', '2. L’objectif', 2, 'Ce qui doit changer, avec un chiffre et une date.', 500],
    ['cible', '3. Le public visé', 2, 'Qui, où, quand il regarde.', 500],
    ['idee', '4. L’idée', 3, 'Une phrase qu’on peut répéter de mémoire.', 800],
    ['actions', '5. Ce qui est fait (une action par ligne)', 4, 'Live, clips, Discord, créateurs…', 1500],
    ['roles', '6. Qui fait quoi', 2, 'Ton rôle, puis monteur, graphiste, créateur, client.', 600],
    ['budget', 'Budget et durée', 1, 'Ex. 1 200 € sur 6 semaines', 120],
    ['apprentissage', '7. Ce qu’on retient', 3, 'Ce qui a marché, ce que tu changerais.', 800]
  ];
  const MODES_CAS = [['simulation', 'Simulation ou proposition (objectifs visés)'], ['reel', 'Mission réalisée (résultats obtenus)']];
  const CHAMPS_BRIEF = [
    ['client', 'Client ou prospect', 1, '', 120],
    ['titre', 'Nom de la campagne', 1, '', 120],
    ['contexte', 'Contexte', 3, 'Marque, jeu, moment, ce qui s’est déjà fait.', 1200],
    ['objectif', 'Objectif mesurable', 2, 'Chiffre + échéance. Ex. 500 membres Discord avant le 30 juin.', 400],
    ['cible', 'Cible', 2, '', 500],
    ['insight', 'Insight (ce que la cible vit ou pense)', 2, 'La vérité sur laquelle repose l’idée.', 500],
    ['message', 'Message unique', 2, 'Une seule phrase.', 300],
    ['ton', 'Ton', 1, 'Ex. complice, précis, sans jargon', 200],
    ['livrables', 'Livrables attendus (un par ligne)', 4, '3 clips verticaux, 1 calendrier…', 1200],
    ['canaux', 'Canaux et formats', 2, '', 500],
    ['planning', 'Calendrier et validations', 2, 'Dates des versions et qui valide.', 600],
    ['budget', 'Budget', 1, '', 120],
    ['mesure', 'Comment on mesure', 2, 'Indicateurs et outil.', 500],
    ['contraintes', 'Contraintes et interdits', 2, 'Droits, mentions, sujets à éviter.', 600]
  ];
  const STATUTS = [['reperee', 'Repérée'], ['envoyee', 'Envoyée'], ['relance', 'Relancée'], ['rh', 'Entretien RH'], ['manager', 'Entretien manager'], ['direction', 'Entretien direction'], ['offre', 'Offre reçue'], ['refus', 'Refus'], ['abandon', 'Abandonnée']];
  const ACTIVES = ['envoyee', 'relance', 'rh', 'manager', 'direction'];
  const PISTES = [['social', 'Social Media Manager (stratégie)'], ['strategist', 'Creative Strategist'], ['campagne', 'Campaign ou Influencer Manager'], ['creative', 'Creative Manager'], ['autre', 'Autre']];
  const PAYS = [['ie', 'Irlande'], ['uk', 'Royaume-Uni'], ['fr', 'France'], ['ca', 'Canada'], ['au', 'Australie'], ['remote', 'Télétravail'], ['autre', 'Autre']];
  const ROUNDS = [['rh', 'RH'], ['manager', 'Manager et cas pratique'], ['direction', 'Direction']];

  /* Questions : [français, anglais, ce que le recruteur vérifie] */
  const COMMUNES = {
    rh: [
      ['Présente-toi en deux minutes.', 'Walk me through your background.', 'Un fil clair : d’où tu viens, ce que tu sais faire, pourquoi ce poste.'],
      ['Pourquoi ce poste et cette entreprise ?', 'Why this role, and why us?', 'Deux faits précis sur eux, pas des compliments.'],
      ['Quelles sont tes attentes de salaire et ta date de disponibilité ?', 'What are your salary expectations and availability?', 'Une fourchette préparée et une date.'],
      ['As-tu le droit de travailler dans le pays ?', 'Do you have the right to work here?', 'Réponse exacte : Irlande oui (UE), Royaume-Uni parrainage nécessaire.']
    ],
    direction: [
      ['Que feras-tu pendant tes 90 premiers jours ?', 'What would your first 90 days look like?', 'Écouter, mesurer, puis une première action visible.'],
      ['Comment relies-tu le social aux objectifs de l’entreprise ?', 'How do you tie social to business goals?', 'Un objectif business, un indicateur social, le lien entre les deux.'],
      ['Où veux-tu être dans trois ans ?', 'Where do you see yourself in three years?', 'Vers le Creative Manager, avec les étapes.']
    ]
  };
  const MANAGER = {
    social: [
      ['Comment construis-tu une stratégie sociale pour un nouveau jeu ?', 'How would you build a social strategy for a new game?', 'Audience, positionnement, rôle de chaque canal, objectifs, indicateurs.'],
      ['Comment briefes-tu un studio ou un créateur ?', 'How do you brief a studio or a creator?', 'Un brief court, un message, des limites, une date de retour.'],
      ['Raconte une campagne et ses chiffres.', 'Tell me about a campaign and its results.', 'Situation, action, résultat chiffré, ce que tu as appris.'],
      ['Que fais-tu quand les chiffres baissent ?', 'What do you do when performance drops?', 'Diagnostic avant action, un test à la fois.']
    ],
    strategist: [
      ['Comment passes-tu d’un brief client à une idée ?', 'How do you turn a client brief into a concept?', 'Objectif, insight, idée, formats, mesure.'],
      ['Comment testes-tu deux créations ?', 'How do you test creatives?', 'Une seule variable à la fois, un indicateur choisi avant.'],
      ['Quels indicateurs suis-tu : CTR, CPA, rétention ?', 'Which metrics do you track?', 'Savoir les définir simplement et dire lequel décide.'],
      ['Présente un brief que tu as écrit.', 'Show me a brief you wrote.', 'Un exemple de ton portfolio.']
    ],
    campagne: [
      ['Comment choisis-tu un créateur ?', 'How do you pick a creator?', 'Adéquation du public avant la taille, contrat et droits.'],
      ['Raconte une campagne livrée de bout en bout.', 'Walk me through a campaign you delivered.', 'Planning, budget, imprévu, résultat.'],
      ['Comment gères-tu un créateur en retard ?', 'A creator is late: what do you do?', 'Anticiper, plan B, prévenir le client tôt.'],
      ['Comment mesures-tu le retour d’une collaboration ?', 'How do you measure a collab?', 'Objectif fixé avant, lien ou code suivi.']
    ],
    creative: [
      ['Comment fais-tu un retour sur une création faible ?', 'How do you give feedback on weak work?', 'Revenir au brief, critiquer le travail et pas la personne.'],
      ['Comment priorises-tu trois demandes urgentes ?', 'Three urgent requests: how do you prioritise?', 'Impact, échéance, qui peut le faire, dire non clairement.'],
      ['Comment as-tu fait grandir quelqu’un ?', 'How have you helped someone grow?', 'Si tu n’as pas encadré : un accompagnement réel, sans inventer.'],
      ['Comment protèges-tu la qualité avec peu de budget ?', 'How do you keep quality on a small budget?', 'Moins de formats, des gabarits, un critère de qualité.']
    ]
  };
  MANAGER.autre = MANAGER.social;
  function questions(piste, round) {
    if (round === 'manager') return (MANAGER[piste] || MANAGER.social).slice();
    return (COMMUNES[round] || COMMUNES.rh).slice();
  }
  const clePrep = (idCand, piste, round) => `${idCand || piste}_${round}`;

  /* Consigne pour jouer l'entretien avec un assistant IA. Les notes de la candidature (contacts) n'y vont jamais. */
  function consigneSimulation(o) {
    const nom = (t, v) => (t.find(x => x[0] === v) || t[0])[1];
    const en = o.langue === 'en';
    const poste = o.poste || nom(PISTES, o.piste === 'autre' ? 'social' : o.piste);
    const qs = questions(o.piste, o.round);
    const reponses = qs.map((q, i) => o.reponses && String(o.reponses[i] || '').trim() ? `- ${q[en ? 1 : 0]}\n  Mes mots-clés : ${String(o.reponses[i]).trim()}` : `- ${q[en ? 1 : 0]}`).join('\n');
    return [
      `Joue un recruteur et fais-moi passer un entretien pour le poste « ${poste} »${o.entreprise ? ` chez ${o.entreprise}` : ''} (tour : ${nom(ROUNDS, o.round)}).`,
      en ? 'Mène l’entretien en anglais. Après chaque réponse, propose une meilleure formulation d’une phrase.' : 'Mène l’entretien en français.',
      'Règles : une seule question à la fois, puis attends ma réponse. Si ma réponse est vague ou sans exemple, relance-moi comme le ferait un recruteur. Ne me donne pas la réponse à ma place et n’invente aucune expérience pour moi.',
      'Au bout de 8 échanges, ou quand j’écris « bilan » : note sur 10, 3 points forts, 3 points à corriger, et la question à retravailler en priorité.',
      `Appuie-toi sur ces questions, dans l’ordre que tu veux, et ajoute tes relances :\n${reponses}`,
      'Si je colle l’annonce après ce message, adapte tes questions. Commence maintenant par te présenter en une phrase et pose ta première question.'
    ].join('\n\n');
  }

  const exemplesCas = () => [
    { nom: 'Lancement d’un jeu indé', mode: 'simulation', client: 'Studio Nébula (fictif)', contexte: 'Jeu de gestion spatiale qui sort dans 6 semaines. Compte TikTok vide, Discord de 120 membres.', objectif: 'Atteindre 500 membres Discord avant la sortie.', cible: 'Joueurs PC de 18 à 30 ans, fans de jeux de gestion.', idee: '', actions: '', roles: '', budget: '1 500 € sur 6 semaines', apprentissage: '', chiffres: [{ nom: 'Membres Discord', avant: '120', apres: '500' }, { nom: 'Vues moyennes par clip', avant: '0', apres: '3000' }] },
    { nom: 'Relancer une chaîne Twitch', mode: 'simulation', client: 'Chaîne de Lou (fictive)', contexte: 'Streameuse qui perd des spectateurs depuis 3 mois, sans clips ni planning fixe.', objectif: 'Passer de 40 à 70 spectateurs moyens en 2 mois.', cible: 'Public francophone du soir.', idee: '', actions: '', roles: '', budget: '600 € par mois', apprentissage: '', chiffres: [{ nom: 'Spectateurs moyens', avant: '40', apres: '70' }, { nom: 'Clips publiés par semaine', avant: '0', apres: '4' }] },
    { nom: 'Marque et créateurs', mode: 'simulation', client: 'Boisson Volt (marque fictive)', contexte: 'Première activation gaming. La marque ne connaît pas Twitch et veut un test avant d’investir plus.', objectif: 'Valider un format créateurs avec un taux de clic mesuré.', cible: 'Joueurs de 18 à 24 ans.', idee: '', actions: '', roles: '', budget: '5 000 € sur 1 mois', apprentissage: '', chiffres: [{ nom: 'Créateurs activés', avant: '0', apres: '4' }, { nom: 'Clics sur le lien suivi', avant: '0', apres: '800' }] }
  ];

  const nombreFr = v => { const s = String(v == null ? '' : v).replace(/\s/g, '').replace(',', '.'); if (!s) return null; const n = Number(s); return Number.isFinite(n) ? n : null; };
  function evolution(avant, apres) {
    const a = nombreFr(avant), b = nombreFr(apres);
    if (a == null || b == null) return '';
    const d = Math.round((b - a) * 100) / 100, signe = d > 0 ? '+' : '';
    if (a <= 0) return `${signe}${d.toLocaleString('fr-FR')}`;
    return `${signe}${d.toLocaleString('fr-FR')} (${signe}${Math.round((b - a) / a * 100)} %)`;
  }
  const lignes = s => String(s || '').split('\n').map(x => x.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  const CLES_CAS = ['contexte', 'objectif', 'cible', 'idee', 'actions', 'roles'];
  function completudeCas(c) {
    const manque = CHAMPS_CAS.filter(f => CLES_CAS.includes(f[0]) && !String(c[f[0]] || '').trim()).map(f => f[1].replace(/^\d\. /, '').replace(/ \(.*\)$/, ''));
    if (!(c.chiffres || []).some(x => x.nom && (x.avant !== '' || x.apres !== ''))) manque.push('Au moins un chiffre');
    const total = CLES_CAS.length + 1;
    return { pct: Math.round((total - manque.length) / total * 100), manque };
  }
  function completudeBrief(b) {
    const utiles = CHAMPS_BRIEF.filter(f => !['budget', 'contraintes'].includes(f[0]));
    const manque = utiles.filter(f => !String(b[f[0]] || '').trim()).map(f => f[1].replace(/ \(.*\)$/, ''));
    return { pct: Math.round((utiles.length - manque.length) / utiles.length * 100), manque };
  }
  const bloc = (t, v) => ({ titre: t, lignes: Array.isArray(v) ? v : String(v || '').split('\n').filter(x => x.trim()) });
  /* Livrables : un objet { titre, mention, blocs[] } utilisé pour l'écran, la copie et l'impression. */
  function livrableCas(c, type) {
    const reel = c.mode === 'reel', nom = c.client || 'Client';
    const chiffres = (c.chiffres || []).filter(x => x.nom).map(x => `${x.nom} : ${x.avant === '' ? '?' : x.avant} → ${x.apres === '' ? '?' : x.apres}${evolution(x.avant, x.apres) ? ', ' + (reel ? '' : 'visé ') + evolution(x.avant, x.apres) : ''}`);
    let titre, blocs, mention = reel ? '' : 'Simulation : les chiffres sont des objectifs visés, pas des résultats obtenus.';
    if (type === 'proposition') {
      titre = `Proposition pour ${nom}`;
      blocs = [bloc('Ce que j’ai compris', c.contexte), bloc('Objectif', c.objectif), bloc('Public visé', c.cible), bloc('L’idée', c.idee), bloc('Plan d’action', lignes(c.actions).map((x, i) => `${i + 1}. ${x}`)), bloc('Répartition des rôles', c.roles), bloc('Budget et durée', c.budget), bloc('Indicateurs suivis', chiffres), bloc('Prochaine étape', 'Un échange de 20 minutes pour valider l’objectif et le calendrier.')];
      mention = 'Proposition : les chiffres sont des objectifs, sans garantie de résultat.';
    } else if (type === 'resume') {
      titre = `${nom} en une minute (à dire en entretien)`;
      blocs = [bloc('Situation', c.contexte), bloc('Mission', c.objectif), bloc('Action', [c.idee, ...lignes(c.actions).slice(0, 3)].filter(Boolean)), bloc('Résultat' + (reel ? '' : ' visé'), chiffres.slice(0, 3)), bloc('Appris', c.apprentissage)];
    } else {
      titre = `Étude de cas : ${nom}`;
      blocs = [bloc('Le point de départ', c.contexte), bloc('L’objectif', c.objectif), bloc('Le public', c.cible), bloc('L’idée', c.idee), bloc('La mise en œuvre', lignes(c.actions).map(x => '• ' + x)), bloc('Qui a fait quoi', c.roles), bloc(reel ? 'Les résultats' : 'Les résultats visés', chiffres), bloc('Ce qu’on retient', c.apprentissage)];
    }
    return { titre, mention, blocs: blocs.filter(b => b.lignes.length) };
  }
  function livrableBrief(b, type) {
    if (type === 'createur') {
      return { titre: `Brief créateur : ${b.titre || b.client || 'campagne'}`, mention: 'Partenariat rémunéré ou produit offert : la mention publicitaire est obligatoire et visible.',
        blocs: [bloc('En une phrase', b.message), bloc('Pour qui', b.cible), bloc('Ton', b.ton), bloc('Ce qu’on te demande', lignes(b.livrables).map(x => '• ' + x)), bloc('Où', b.canaux), bloc('Dates et validations', b.planning), bloc('À respecter', b.contraintes)].filter(x => x.lignes.length) };
    }
    return { titre: `Brief : ${b.titre || b.client || 'sans titre'}`, mention: '',
      blocs: CHAMPS_BRIEF.filter(f => !['client', 'titre'].includes(f[0])).map(f => bloc(f[1].replace(/ \(.*\)$/, ''), f[0] === 'livrables' ? lignes(b.livrables).map(x => '• ' + x) : b[f[0]])).filter(x => x.lignes.length) };
  }
  const texteLivrable = l => [l.titre.toUpperCase(), l.mention, ...l.blocs.map(b => `\n${b.titre}\n${b.lignes.join('\n')}`)].filter(Boolean).join('\n');

  const ajouterJours = (iso, j) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + j); return d.toISOString().slice(0, 10); };
  /* Alertes d'une candidature : relance à J+7 après l'envoi, ou date choisie. */
  function suite(c, auj) {
    if (!ACTIVES.includes(c.statut) && c.statut !== 'reperee') return null;
    const date = c.prochaine || (c.statut === 'envoyee' && c.date ? ajouterJours(c.date, 7) : '');
    if (!date) return null;
    const libelle = c.statut === 'reperee' ? 'Postuler' : c.statut === 'envoyee' ? 'Relancer' : ['rh', 'manager', 'direction'].includes(c.statut) ? 'Entretien ou retour' : 'Prendre des nouvelles';
    return { date, libelle, due: date <= auj, retard: date < auj };
  }
  function alerteSalaire(c) {
    const n = nombreFr(c.salaire);
    if (c.pays !== 'uk') return '';
    if (n == null) return 'Royaume-Uni : vérifie que le salaire atteint 41 700 £ et que l’employeur est sur la liste des sponsors.';
    return n < SEUIL_UK ? 'Salaire sous 41 700 £ : en principe pas de visa Skilled Worker sur ce poste.' : 'Salaire au-dessus de 41 700 £. Vérifie aussi le « going rate » et la licence de sponsor.';
  }
  function csvCandidatures(liste) {
    const nom = (t, v) => (t.find(x => x[0] === v) || [v, v])[1];
    const cel = v => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = '\'' + s; return `"${s.replace(/"/g, '""')}"`; };
    return '﻿' + [['Entreprise', 'Poste', 'Piste', 'Pays', 'Statut', 'Envoyée le', 'Prochaine date', 'Salaire', 'Lien', 'Notes'], ...liste.map(c => [c.entreprise, c.poste, nom(PISTES, c.piste), nom(PAYS, c.pays), nom(STATUTS, c.statut), c.date, c.prochaine, c.salaire, c.lien, c.notes])].map(r => r.map(cel).join(';')).join('\r\n');
  }

  /* Consignes à copier dans un assistant IA. [id, groupe, titre, quand, consigne] ; {contexte} est remplacé. */
  const PROMPTS = [
    ['mentor', 'Apprendre', 'Une leçon de 10 minutes', 'Tu bloques sur une notion.', 'Explique-moi « [notion] » comme à une community manager expérimentée qui a un TDAH : 5 points courts maximum, un exemple tiré du jeu vidéo ou de Twitch, puis une seule question pour vérifier que j’ai compris. Attends ma réponse avant de continuer.'],
    ['quiz', 'Apprendre', 'Me faire réviser', 'Après une leçon.', 'Interroge-moi sur « [sujet] » avec 8 questions de mise en situation, une à la fois. Après chaque réponse, dis ce qui est juste, ce qui manque, en 3 lignes. À la fin, liste mes 2 points faibles.'],
    ['anglais', 'Apprendre', 'Entretien en anglais', 'Avant un entretien au Royaume-Uni ou en Irlande.', 'You are a hiring manager at a games company. Interview me for a [role] position. Ask one question at a time, wait for my answer, then correct my English and suggest one stronger phrasing before the next question.'],
    ['metriques', 'Apprendre', 'Comprendre les indicateurs', 'Pour la piste Creative Strategist.', 'Apprends-moi CTR, CPA, taux de rétention et test A/B avec un seul exemple filé sur le lancement d’un jeu. Puis donne-moi 3 petits exercices de calcul avec les corrigés à la fin.'],
    ['idees', 'Travailler', 'Trouver des angles', 'Page blanche.', 'Voici mon contexte :\n{contexte}\nPropose 10 angles de campagne très différents. Pour chacun : une phrase, le format, l’indicateur. Signale ceux qui sont déjà usés.'],
    ['critique', 'Travailler', 'Critiquer mon travail', 'Avant d’envoyer un brief ou une proposition.', 'Joue un directeur créatif exigeant. Voici mon document :\n{contexte}\nDonne les 3 faiblesses les plus graves, dans l’ordre, avec pour chacune une correction concrète. N’invente aucun chiffre.'],
    ['decliner', 'Travailler', 'Décliner un contenu', 'Un live ou un événement à recycler.', 'À partir de ce contenu :\n{contexte}\nPropose 1 titre de clip, 3 publications (TikTok, X, Discord) et un horaire conseillé à tester. Garde le ton du créateur.'],
    ['rapport', 'Travailler', 'Commenter des chiffres', 'Rapport mensuel client.', 'Voici des chiffres anonymisés :\n{contexte}\nÉcris 5 lignes pour le client : ce qui monte, ce qui baisse, une hypothèse (présentée comme telle), une action pour le mois suivant.'],
    ['annonce', 'Travailler', 'Décoder une offre d’emploi', 'Avant de postuler.', 'Voici une annonce :\n[colle l’annonce]\nEt mon parcours :\n[ton CV sans coordonnées]\nTableau : exigence, preuve que j’ai, manque. Ne m’invente aucune expérience. Termine par « postuler ou passer » avec une raison.']
  ];
  const ROUTINE = ['Lundi, 15 min : une notion avec « Une leçon de 10 minutes ».', 'Mercredi, 15 min : « Me faire réviser » sur la notion de lundi.', 'Vendredi, 20 min : une étude de cas fictive, puis « Critiquer mon travail ».', 'Avant chaque entretien : « Entretien en anglais ».'];
  const GARDE_FOUS = ['Jamais de nom de client, de chiffre confidentiel ni de donnée personnelle dans une IA : remplace par « Client A ».', 'Vérifie tout chiffre, loi ou tendance à la source : une IA peut se tromper avec assurance.', 'Relis et mets ta voix : ne publie pas un texte brut.', 'Si le client ou l’employeur a une règle sur l’IA, elle passe avant.'];

  const neuf = () => ({ cas: [], briefs: [], candidatures: [], prep: {} });
  const texte = (v, max) => typeof v === 'string' ? v.slice(0, max) : '';
  const enumere = (v, liste, d) => liste.includes(v) ? v : d;
  function normaliser(o) {
    const out = neuf();
    if (!o || typeof o !== 'object') return out;
    const liste = (src, max, f) => { const vus = new Set(), r = []; if (Array.isArray(src)) for (const x of src.slice(0, max)) { if (!x || typeof x !== 'object' || !ID_RE.test(x.id) || vus.has(x.id)) continue; vus.add(x.id); r.push(Object.assign({ id: x.id }, f(x))); } return r; };
    out.cas = liste(o.cas, 40, x => Object.assign({ mode: enumere(x.mode, ['simulation', 'reel'], 'simulation') }, Object.fromEntries(CHAMPS_CAS.map(f => [f[0], texte(x[f[0]], f[4])])),
      { chiffres: (Array.isArray(x.chiffres) ? x.chiffres.slice(0, 8) : []).map(c => ({ nom: texte(c && c.nom, 80), avant: texte(c && c.avant, 20), apres: texte(c && c.apres, 20) })) }));
    out.briefs = liste(o.briefs, 40, x => Object.fromEntries(CHAMPS_BRIEF.map(f => [f[0], texte(x[f[0]], f[4])])));
    out.candidatures = liste(o.candidatures, 200, x => ({ entreprise: texte(x.entreprise, 120), poste: texte(x.poste, 120), piste: enumere(x.piste, PISTES.map(p => p[0]), 'social'), pays: enumere(x.pays, PAYS.map(p => p[0]), 'ie'),
      statut: enumere(x.statut, STATUTS.map(s => s[0]), 'reperee'), date: ISO_RE.test(x.date) ? x.date : '', prochaine: ISO_RE.test(x.prochaine) ? x.prochaine : '', salaire: texte(x.salaire, 20),
      lien: typeof x.lien === 'string' && /^https?:\/\/[^\s<>"']+$/i.test(x.lien) ? x.lien.slice(0, 500) : '', notes: texte(x.notes, 1000) }));
    if (o.prep && typeof o.prep === 'object') for (const [k, v] of Object.entries(o.prep).slice(0, 120)) {
      if (!ID_RE.test(k) || !v || typeof v !== 'object') continue;
      out.prep[k] = { reponses: [0, 1, 2, 3].map(i => texte(v.reponses && v.reponses[i], 1200)), notes: [0, 1, 2, 3].map(i => enumere(v.notes && v.notes[i], [0, 1, 2, 3], 0)) };
    }
    return out;
  }
  return { CHAMPS_CAS, CHAMPS_BRIEF, MODES_CAS, STATUTS, PISTES, PAYS, ROUNDS, PROMPTS, ROUTINE, GARDE_FOUS, SEUIL_UK, questions, clePrep, consigneSimulation, exemplesCas, evolution, completudeCas, completudeBrief, livrableCas, livrableBrief, texteLivrable, suite, alerteSalaire, csvCandidatures, ajouterJours, neuf, normaliser };
}));
