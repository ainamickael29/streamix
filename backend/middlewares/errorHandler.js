/**
 * Middleware global de gestion d'erreurs.
 * Placé en dernier dans app.js, il intercepte toute erreur transmise
 * via next(error) ou levée dans une fonction async (grâce à express-async
 * ou un simple try/catch qui appelle next).
 */
function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;

  console.error(`[ERREUR] ${req.method} ${req.originalUrl} -> ${err.message}`);

  res.status(statusCode).json({
    message: err.message || "Erreur interne du serveur.",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
}

/**
 * Middleware pour les routes non trouvées (404).
 */
function notFound(req, res, next) {
  const error = new Error(`Route non trouvée : ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

module.exports = { errorHandler, notFound };
