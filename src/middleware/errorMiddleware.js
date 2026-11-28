// Gestion centralisée des erreurs : une seule réponse JSON pour tous les contrôleurs.
export function errorMiddleware(err, _req, res, _next) {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ success: false, status, message: err.message || 'Erreur serveur' });
}
