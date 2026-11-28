// Stockage JSON : aucune base de données à installer.
// readItems() lit le fichier, writeItems() l'écrase proprement.
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.join(process.cwd(), 'data');
const FICHIER = path.join(DATA_DIR, 'items.json');

export function ensureData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(FICHIER)) fs.writeFileSync(FICHIER, '[]', 'utf8');
}

export function readItems() {
  ensureData();
  return JSON.parse(fs.readFileSync(FICHIER, 'utf8'));
}

export function writeItems(items) {
  ensureData();
  fs.writeFileSync(FICHIER, JSON.stringify(items, null, 2), 'utf8');
}
