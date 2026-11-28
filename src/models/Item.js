// Modèle : validation des champs `titre`, `montant`, `categorie`, `date`.
export class ValidationError extends Error {
  constructor(message) { super(message); this.name = 'ValidationError'; this.status = 400; }
}

const CHAMPS = ["titre","montant","categorie","date"];

export function validateItem(body = {}) {
  for (const cle of CHAMPS) {
    const valeur = body[cle];
    if (valeur === undefined || valeur === null || String(valeur).trim() === '') {
      throw new ValidationError('Le champ ' + cle + ' est obligatoire.');
    }
  }
  return true;
}
