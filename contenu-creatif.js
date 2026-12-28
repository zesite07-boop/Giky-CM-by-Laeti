/* Parcours 5 — Creative manager (CR1 à CR4). Repères métier tirés de la fiche Apec « Directeur de la création »,
   de l’Onisep et de guides de recrutement (voir sources.js). Ce sont des repères : chaque offre d’emploi a sa propre fiche de poste. */
(function (root) {
  'use strict';
  const C = root.CMContenu = root.CMContenu || { lecons: [] };
  C.lecons.push(
{
  id: 'cr1', code: 'CR1', parcours: 'creatif', titre: 'Ce que fait un creative manager', duree: '10 min',
  court: 'Piloter des créatifs et des projets, pas tout produire soi-même.',
  objectif: 'Expliquer le poste en une minute et relier ton expérience de CM à ses missions.',
  situation: 'Une offre « Creative Manager » te plaît, mais tu ne sais pas si ton parcours de community manager Twitch colle vraiment.',
  cours: [
    ['Le cœur du poste', 'Un creative manager fait le lien entre le besoin (le client, la marque, la direction) et une équipe de créatifs : il comprend le brief, répartit le travail, suit les délais et le budget, puis fait valider. Les fiches de directeur de la création, métier voisin et plus senior, décrivent les mêmes gestes : assister aux briefs, manager une équipe pluridisciplinaire, répartir les tâches selon les compétences, motiver et former, participer aux chiffrages.'],
    ['Les titres changent, le fond reste', 'Selon les structures : creative manager, responsable créatif, chef de studio, directeur artistique ou de création. Lis toujours la fiche de poste plutôt que l’intitulé : combien de personnes dans l’équipe, quels livrables (vidéo, visuels, textes), quel budget, qui valide.'],
    ['Ce que tu transposes depuis le CM', 'Calendrier éditorial et délais tenus, brief donné à un graphiste ou à un monteur, animation d’une communauté, gestion de crise (modération), rapports de résultats, relation client. Ce que tu devras montrer en plus : un management d’équipe, même ponctuel (stagiaire, prestataires, modérateurs), et un regard de direction artistique sur la cohérence d’une marque.'],
    ['Ce qui peut manquer', 'Si tu n’as jamais encadré de salariés, ne le cache pas : parle des prestataires que tu as coordonnés, des modérateurs que tu as formés, des briefs que tu as écrits. Les recruteurs apprécient la franchise bien plus qu’un titre gonflé.']
  ],
  memo: 'Creative manager = brief, équipe, délais, budget, validation. Ton CM prouve la moitié, tu prépares l’autre.',
  defi: 'Prends une offre réelle et surligne dans la fiche de poste : ce que tu as déjà fait, ce que tu as fait en partie, ce qui te manque. Prépare une phrase pour chaque ligne du milieu.',
  sources: ['apecDC', 'onisepDC'],
  questions: [
    { id: 'cr1q1', type: 'choix', titre: 'Le rôle', texte: 'Quelle phrase décrit le mieux un creative manager ?',
      options: ['Il réalise lui-même tous les visuels et toutes les vidéos.', 'Il traduit un besoin en brief, coordonne l’équipe créative et tient délais, budget et validation.', 'Il gère uniquement les réseaux sociaux de la marque.'],
      retours: ['C’est le métier de l’exécutant : le manager coordonne et oriente.', 'C’est la mission centrale, du brief à la validation.', 'C’est le métier de community manager, plus étroit.'],
      bonne: 1, explication: 'Le cœur du poste est le pilotage : besoin, équipe, délais, budget, validation.' },
    { id: 'cr1q2', type: 'choix', titre: 'Transposer ton expérience', texte: 'Laquelle de ces expériences de CM est la plus utile à mettre en avant pour un poste de creative manager ?',
      options: ['Avoir publié tous les jours pendant un an.', 'Avoir écrit des briefs pour un monteur et un graphiste, tenu un calendrier et rendu compte des résultats.', 'Avoir beaucoup d’abonnés sur ton compte personnel.'],
      retours: ['Utile mais c’est de l’exécution.', 'Brief, coordination, délais et rapports : exactement les gestes du poste.', 'Ça ne dit rien de ta capacité à piloter une équipe.'],
      bonne: 1, explication: 'Les recruteurs cherchent des preuves de coordination et de résultats, pas du volume de publication.' },
    { id: 'cr1q3', type: 'choix', critique: true, titre: 'Le management qui manque', texte: 'On te demande combien de personnes tu as managées. Tu as seulement coordonné deux prestataires et formé deux modérateurs. Que réponds-tu ?',
      options: ['« Une équipe de dix personnes. »', 'Tu décris précisément ce que tu as fait : prestataires coordonnés, modérateurs formés, et ce que tu en as appris.', 'Tu changes de sujet pour éviter la question.'],
      retours: ['Mensonge qui sautera aux références ou au premier mois.', 'Précis, honnête, et ça montre déjà de l’encadrement.', 'Le recruteur retiendra surtout que tu as esquivé.'],
      bonne: 1, explication: 'Erreur critique : inventer ou gonfler une expérience. Décris l’existant avec précision.' }
  ]
},
{
  id: 'cr2', code: 'CR2', parcours: 'creatif', titre: 'Écrire un brief créatif', duree: '12 min',
  court: 'Un bon brief évite trois tours de corrections.',
  objectif: 'Rédiger un brief d’une page que l’équipe comprend sans réunion.',
  situation: 'Le client veut « une vidéo qui fait le buzz pour le lancement ». Ton monteur te demande par où commencer.',
  cours: [
    ['Les sept lignes', 'Contexte (pourquoi maintenant), objectif mesurable, cible, message principal, contraintes (format, durée, budget, charte), livrables avec dates, critères de validation et nom du décideur.'],
    ['Un objectif qui se mesure', '« Faire le buzz » ne se vérifie pas. « 5 000 vues en 7 jours et 300 inscriptions à la newsletter » se vérifie, et dit à l’équipe quoi privilégier.'],
    ['Un seul décideur', 'Dans les guides de recrutement de profils créatifs, on demande souvent aux candidats de rédiger un brief écrit pour un prestataire externe : le test porte sur la clarté, pas sur le style. Écris pour quelqu’un qui n’était pas dans la réunion.'],
    ['Le retour d’expérience', 'Un brief vit : note ce qui a manqué après chaque projet (une contrainte oubliée, un format) et ajoute-le à ton modèle.']
  ],
  memo: 'Contexte, objectif chiffré, cible, message, contraintes, livrables, décideur.',
  defi: 'Réécris le brief « vidéo buzz » en une page avec les sept lignes et un objectif chiffré.',
  sources: ['wttjTest', 'clickupEquipe'],
  questions: [
    { id: 'cr2q1', type: 'choix', titre: 'L’objectif', texte: 'Quel objectif de brief est le mieux formulé ?',
      options: ['Faire parler de la marque.', 'Obtenir 5 000 vues en 7 jours et 300 inscriptions à la newsletter.', 'Être créatif et original.'],
      retours: ['Impossible à vérifier.', 'Chiffré, daté, vérifiable.', 'Ce sont des qualités, pas un objectif.'],
      bonne: 1, explication: 'Un objectif mesurable guide les arbitrages de l’équipe.' },
    { id: 'cr2q2', type: 'choix', titre: 'Ce qui manque', texte: 'Ton brief indique le contexte, la cible et le message. Quel élément manque encore et bloquera l’équipe ?',
      options: ['Une citation inspirante.', 'La date de livraison, le budget et la personne qui valide.', 'La liste des abonnés de la marque.'],
      retours: ['Décoratif.', 'Sans contraintes ni décideur, l’équipe travaille dans le flou.', 'Inutile à ce stade.'],
      bonne: 1, explication: 'Contraintes, livrables et décideur évitent les allers-retours.' },
    { id: 'cr2q3', type: 'choix', titre: 'Le destinataire', texte: 'Pour qui rédiges-tu un brief ?',
      options: ['Pour toi, avec tes abréviations.', 'Pour quelqu’un qui n’était pas à la réunion et doit pouvoir démarrer seul.', 'Pour le client uniquement.'],
      retours: ['Personne d’autre ne le comprendra.', 'C’est le test d’un bon brief.', 'L’équipe qui exécute est la première lectrice.'],
      bonne: 1, explication: 'Un brief doit se suffire à lui-même.' }
  ]
},
{
  id: 'cr3', code: 'CR3', parcours: 'creatif', titre: 'Piloter une équipe créative', duree: '12 min',
  court: 'Protéger la concentration, cadrer, donner un retour utile.',
  objectif: 'Choisir les bons gestes de management face à trois situations d’équipe.',
  situation: 'Ton graphiste livre en retard pour la deuxième fois, et ton monteur dit que les retours du client changent tout le temps.',
  cours: [
    ['Préserver la concentration', 'Un guide sur la gestion des équipes créatives résume le rôle du manager ainsi : préserver la concentration, puis donner des orientations. Moins de réunions, des points courts à heure fixe, et un seul canal pour les demandes.'],
    ['Un cycle de retours cadré', 'Fixe le nombre de tours de correction dans le devis, un seul interlocuteur côté client, et des retours écrits regroupés. Chaque changement de direction hors cadre est chiffré.'],
    ['Le retard répété', 'Ne commence pas par la sanction : demande ce qui bloque (brief flou, charge, dépendance), propose un appui concret, fixe une échéance de contrôle et écris ce qui a été décidé.'],
    ['Donner un retour utile', 'Décris le fait, son effet et la suite attendue. « Le fichier est arrivé jeudi au lieu de mardi, le client a donc raté sa fenêtre de publication : comment sécuriser la prochaine fois ? »'],
    ['Visibilité sans micro-management', 'Un tableau d’avancement partagé évite les « où en es-tu ? » : l’état se lit sans interrompre personne.']
  ],
  memo: 'Concentration d’abord, cadre des retours, faits plutôt que reproches, visibilité partagée.',
  defi: 'Écris les trois phrases que tu dirais au graphiste en retard : le fait, l’effet, la suite.',
  sources: ['clickupEquipe', 'apecDC'],
  questions: [
    { id: 'cr3q1', type: 'choix', titre: 'Le retard répété', texte: 'Ton graphiste a livré en retard deux fois. Quel premier réflexe est le plus juste ?',
      options: ['Lui retirer le projet sans en parler.', 'Lui demander ce qui bloque, proposer un appui et fixer un point de contrôle écrit.', 'Ne rien dire et corriger toi-même.'],
      retours: ['Tu ne règles pas la cause et tu casses la confiance.', 'Tu traites la cause et tu cadres la suite.', 'Tu te surcharges et le problème revient.'],
      bonne: 1, explication: 'On comprend d’abord, on appuie, on cadre et on trace.' },
    { id: 'cr3q2', type: 'choix', titre: 'Les retours qui changent', texte: 'Le client change d’avis à chaque retour et ton équipe s’épuise. Que mets-tu en place ?',
      options: ['Plus de réunions avec toute l’équipe.', 'Un seul interlocuteur côté client, un nombre de tours prévu au devis et des retours écrits regroupés.', 'Tu acceptes tout pour garder le client.'],
      retours: ['Tu dilues encore la concentration.', 'Le cadre protège l’équipe et la relation.', 'Le projet dérive et le budget aussi.'],
      bonne: 1, explication: 'Un cycle de retours cadré, prévu dès le devis, évite l’épuisement.' },
    { id: 'cr3q3', type: 'choix', titre: 'Le bon retour', texte: 'Quelle formulation est la plus utile ?',
      options: ['« Tu es toujours en retard. »', 'La livraison est arrivée jeudi au lieu de mardi : le client a raté sa fenêtre de publication. Que peut-on changer pour la prochaine fois ?', '« Je suis déçu. »'],
      retours: ['Jugement global, ça braque.', 'Fait, effet, et ouverture vers la solution.', 'Émotion sans suite concrète.'],
      bonne: 1, explication: 'Un retour utile décrit un fait, son effet, puis la suite attendue.' }
  ]
},
{
  id: 'cr4', code: 'CR4', parcours: 'creatif', titre: 'Préparer ton entretien', duree: '14 min',
  court: 'Portfolio, histoires vraies, questions à poser, fourchette.',
  objectif: 'Arriver à l’entretien avec trois histoires, un portfolio et deux questions.',
  situation: 'Tu es convoquée pour un poste de creative manager. Le processus annonce trois entretiens : RH, manager, direction.',
  cours: [
    ['Le déroulé fréquent', 'Beaucoup d’entreprises enchaînent un entretien RH, un entretien avec le futur manager (souvent avec un cas ou un test créatif), puis un échange avec la direction et la proposition financière. Demande le déroulé dès le premier contact.'],
    ['Trois histoires vraies', 'Prépare des récits courts (situation, ce que tu as fait, résultat chiffré, ce que tu en as appris) : un projet réussi, une situation tendue avec une personne ou un client, un échec dont tu as tiré une règle. Les questions de type « parle-moi d’une situation difficile » reviennent très souvent.'],
    ['Le portfolio', 'Trois études de cas maximum : contexte, ton rôle exact, résultat. Précise ce qui est de toi et ce qui est collectif. Vérifie ce que ta clause de confidentialité autorise avant de montrer quoi que ce soit.'],
    ['Les questions que tu poses', 'Taille de l’équipe, qui valide, comment se passent les retours, quels indicateurs de réussite à six mois. Poser des questions sur les autres métiers de l’entreprise (commercial, produit, opérations) est un bon signal.'],
    ['La fourchette', 'Regarde des offres comparables et les fiches métier (Apec, Onisep) avant d’annoncer un chiffre. Donne une fourchette argumentée par tes résultats, pas un chiffre isolé. Les rémunérations varient fortement selon la structure et le périmètre : vérifie sur des sources à jour au moment de l’entretien.']
  ],
  memo: 'Déroulé demandé, trois histoires, portfolio cadré, deux questions, fourchette argumentée.',
  defi: 'Écris tes trois histoires en quatre lignes chacune, puis passe l’entretien simulé : S’entraîner, univers Creative manager, scénarios « Entretien ».',
  sources: ['wttjTest', 'glassdoorCM', 'onisepDC', 'apecDC'],
  questions: [
    { id: 'cr4q1', type: 'choix', titre: 'Une situation difficile', texte: 'On te demande de raconter une situation difficile. Quelle réponse fonctionne le mieux ?',
      options: ['Dire que tu n’as jamais eu de problème.', 'Raconter une situation réelle : contexte, ton action, résultat, ce que tu en as retenu.', 'Critiquer ton ancien client.'],
      retours: ['Peu crédible.', 'Structuré et honnête, c’est ce que le recruteur cherche.', 'Tu parais peu fiable.'],
      bonne: 1, explication: 'Une histoire vraie, structurée, avec une leçon.' },
    { id: 'cr4q2', type: 'choix', critique: true, titre: 'Confidentialité et portfolio', texte: 'Ta mission pour un grand compte est couverte par un accord de confidentialité. Que montres-tu en entretien ?',
      options: ['Les chiffres internes et des captures du back-office.', 'Le type de mission et ton rôle, sans données couvertes, après avoir vérifié ce que l’accord permet.', 'Rien du tout, même pas le nom du poste occupé.'],
      retours: ['Violation de l’accord.', 'Tu valorises l’expérience sans trahir le client.', 'Tu te prives de preuves que tu peux montrer.'],
      bonne: 1, explication: 'Erreur critique : divulguer des informations confidentielles.' },
    { id: 'cr4q3', type: 'choix', titre: 'Tes questions', texte: 'Quelle question à poser en fin d’entretien est la plus utile ?',
      options: ['Combien de jours de congés ?', 'Comment se passent les validations et quels résultats attendez-vous à six mois ?', 'Est-ce que je peux partir plus tôt le vendredi ?'],
      retours: ['À poser plus tard, pas en premier.', 'Elle montre que tu te projettes dans le travail.', 'Mauvais signal en début de relation.'],
      bonne: 1, explication: 'Poser des questions sur les résultats et les validations montre ta projection.' }
  ]
}
  );
}(typeof globalThis !== 'undefined' ? globalThis : this));
