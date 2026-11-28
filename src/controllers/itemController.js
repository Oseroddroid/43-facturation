// Contrôleur : logique métier de l'API (liste, recherche, création, modification, suppression).
import { randomBytes } from 'node:crypto';
import { readItems, writeItems } from '../config/db.js';
import { validateItem, ValidationError } from '../models/Item.js';

const nouvelId = () => randomBytes(12).toString('hex'); // 24 caractères hexadécimaux

function erreur(status, message) {
  const e = new Error(message);
  e.status = status;
  return e;
}

export function lister(req, res) {
  let items = readItems();
  const q = (req.query.q || '').toLowerCase().trim();
  const tri = req.query.tri || 'recent';
  if (q) items = items.filter(it => JSON.stringify(it).toLowerCase().includes(q));
  if (tri === 'titre') items = [...items].sort((a, b) => String(a.nom || a.titre || a.produit || '').localeCompare(String(b.nom || b.titre || b.produit || '')));
  if (tri === 'ancien') items = [...items].reverse();
  res.json({ success: true, count: items.length, data: items });
}

export function creer(req, res) {
  validateItem(req.body);
  const item = { _id: nouvelId(), creeLe: new Date().toISOString(), ...req.body };
  const items = readItems();
  items.push(item);
  writeItems(items);
  res.status(201).json({ success: true, data: item });
}

export function modifier(req, res) {
  const items = readItems();
  const index = items.findIndex(it => it._id === req.params.id);
  if (index === -1) throw erreur(404, 'Élément introuvable.');
  validateItem(req.body);
  items[index] = { ...items[index], ...req.body, modifieLe: new Date().toISOString() };
  writeItems(items);
  res.json({ success: true, data: items[index] });
}

export function supprimer(req, res) {
  const items = readItems();
  const index = items.findIndex(it => it._id === req.params.id);
  if (index === -1) throw erreur(404, 'Élément introuvable.');
  items.splice(index, 1);
  writeItems(items);
  res.status(204).end();
}
