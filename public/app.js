// Frontend : toutes les requêtes passent par fetch() vers l'API Express.
const API = 'http://localhost:6043/api/facturation';
const champs = [  { key: 'titre', label: 'Titre', type: 'text' },
  { key: 'montant', label: 'Montant (€)', type: 'number' },
  { key: 'categorie', label: 'Catégorie', type: 'text' },
  { key: 'date', label: 'Date (AAAA-MM-JJ)', type: 'text' }];
const corps = document.getElementById('corps');
const message = document.getElementById('message');
const recherche = document.getElementById('recherche');

async function charger() {
  const q = recherche.value.trim();
  const reponse = await fetch(API + (q ? '?q=' + encodeURIComponent(q) : ''));
  const donnees = await reponse.json();
  corps.innerHTML = '';
  document.getElementById('compte').textContent = donnees.count;
  for (const item of donnees.data) {
    const tr = document.createElement('tr');
    const cellules = champs.map(c => '<td>' + String(item[c.key] ?? '').replace(/</g,'&lt;') + '</td>').join('');
    tr.innerHTML = cellules + '<td><button class="supprimer" data-id="' + item._id + '">Supprimer</button></td>';
    corps.appendChild(tr);
  }
  corps.querySelectorAll('.supprimer').forEach(btn => {
    btn.addEventListener('click', async () => {
      await fetch(API + '/' + btn.dataset.id, { method: 'DELETE' });
      charger();
    });
  });
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const corpsForm = new FormData(e.target);
  const objet = {};
  for (const c of champs) objet[c.key] = c.type === 'number' ? Number(corpsForm.get(c.key)) : String(corpsForm.get(c.key));
  const reponse = await fetch(API, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(objet)
  });
  const resultat = await reponse.json();
  message.textContent = resultat.success ? 'Élément ajouté.' : (resultat.message || 'Erreur');
  if (resultat.success) { e.target.reset(); charger(); }
});

recherche.addEventListener('input', charger);
charger();
