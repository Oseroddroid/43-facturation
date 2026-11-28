// Données de démonstration : 5 éléments créés au premier lancement.
import { writeItems } from '../config/db.js';

const donnees = [
  {
    titre: "Salaire",
    montant: 2400,
    categorie: "Revenu",
    date: "2026-11-01"
  },
  {
    titre: "Loyer",
    montant: 850,
    categorie: "Logement",
    date: "2026-11-05"
  },
  {
    titre: "Courses",
    montant: 65,
    categorie: "Alimentation",
    date: "2026-11-10"
  },
  {
    titre: "Transport",
    montant: 40,
    categorie: "Déplacement",
    date: "2026-11-15"
  },
  {
    titre: "Loisirs",
    montant: 30,
    categorie: "Détente",
    date: "2026-11-20"
  }
];

export function seed() {
  const items = donnees.map((d, i) => ({
    _id: 'seed' + String(i + 1).padStart(21, '0'),
    creeLe: new Date().toISOString(),
    ...d
  }));
  writeItems(items);
  console.log('Seed terminé : ' + items.length + ' éléments.');
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) seed();
