// Tests de l'atelier : node tests/atelier.test.js
'use strict';
const assert = require('assert');
const A = require('../atelier.js'), M = require('../moteur.js');
assert.strictEqual(A.evolution('1 200', '1 410'), '+210 (+18 %)');
assert.strictEqual(A.evolution('0', '500'), '+500');
assert.strictEqual(A.evolution('', '5'), '');
assert.strictEqual(A.exemplesCas().length, 3);
for (const e of A.exemplesCas()) for (const t of ['etude', 'proposition', 'resume']) {
  const s = A.texteLivrable(A.livrableCas(e, t));
  assert(s.toLowerCase().includes(e.client.toLowerCase()) && !/undefined|NaN/.test(s), e.nom + t);
  assert(/objectifs? vis|objectifs, sans/.test(s), 'une simulation est toujours annoncée ' + t);
}
assert(!A.texteLivrable(A.livrableCas(Object.assign(A.exemplesCas()[0], { mode: 'reel' }), 'etude')).includes('Simulation'));
assert.strictEqual(A.completudeCas({ chiffres: [] }).pct, 0);
const b = { client: 'X', titre: 'T', message: 'M', livrables: '- clip\n- post', cible: 'C', contraintes: '', budget: '999 €', contexte: 'secret' };
const cr = A.texteLivrable(A.livrableBrief(b, 'createur'));
assert(cr.includes('• clip') && !cr.includes('999') && !cr.includes('secret'), 'la version créateur ne montre ni budget ni contexte interne');
assert(A.texteLivrable(A.livrableBrief(b, 'interne')).includes('999'));
assert.deepStrictEqual(A.suite({ statut: 'envoyee', date: '2026-12-01' }, '2026-12-08'), { date: '2026-12-08', libelle: 'Relancer', due: true, retard: false });
assert.strictEqual(A.suite({ statut: 'refus', date: '2026-12-01', prochaine: '2026-12-02' }, '2026-12-08'), null);
assert(A.alerteSalaire({ pays: 'uk', salaire: '35 000' }).includes('sous 41 700'));
assert.strictEqual(A.alerteSalaire({ pays: 'ie', salaire: '35000' }), '');
assert(A.csvCandidatures([{ entreprise: '=1+1', poste: 'a"b' }]).includes('"\'=1+1";"a""b"'));
for (const [p] of A.PISTES) for (const [r] of A.ROUNDS) { const q = A.questions(p, r); assert(q.length >= 3 && q.length <= 4 && q.every(x => x.length === 3)); }
// Sauvegarde : aller-retour, rejet de l'invalide, ancienne sauvegarde sans atelier acceptée
require('../contenu.js'); require('../contenu-apprendre.js'); require('../contenu-entrainer.js'); require('../contenu-business.js'); require('../contenu-clients.js'); require('../contenu-bonus.js'); require('../contenu-reseaux.js'); require('../contenu-calculs.js'); require('../contenu-creatif.js'); require('../contenu-expert.js'); require('../contenu-expert-2.js');
const C = globalThis.CMContenu;
const e = M.neuf();
e.atelier.cas.push(Object.assign(A.exemplesCas()[1], { id: 'c1' }));
e.atelier.candidatures.push({ id: 'a1', entreprise: 'IGN', poste: 'SMM', piste: 'social', pays: 'uk', statut: 'envoyee', date: '2026-12-29', prochaine: '', salaire: '42000', lien: 'javascript:alert(1)', notes: '' }, { id: '<x>' });
e.atelier.prep.a1_rh = { reponses: ['oui'], notes: [3, 9] };
e.outil = 'candidatures'; e.favoris = ['candidatures', 'ia'];
const n = M.importer(JSON.stringify(e), C);
assert.strictEqual(n.atelier.cas[0].client, 'Chaîne de Lou (fictive)');
assert.strictEqual(n.atelier.candidatures.length, 1);
assert.strictEqual(n.atelier.candidatures[0].lien, '');
assert.deepStrictEqual(n.atelier.prep.a1_rh, { reponses: ['oui', '', '', ''], notes: [3, 0, 0, 0] });
assert.strictEqual(n.outil, 'candidatures'); assert.deepStrictEqual(n.favoris, ['candidatures', 'ia']);
const v = M.neuf(); delete v.atelier;
assert.deepStrictEqual(M.importer(JSON.stringify(v), C).atelier, A.neuf());
const s = A.consigneSimulation({ entreprise: 'IGN', poste: 'SMM', piste: 'social', round: 'manager', langue: 'en', reponses: ['mes canaux'] });
assert(s.includes('chez IGN') && s.includes('en anglais') && s.includes('mes canaux') && s.includes('How would you build'));
assert(!/undefined|null/.test(A.consigneSimulation({ piste: 'autre', round: 'rh', langue: 'fr' })));
console.log('atelier : OK');
