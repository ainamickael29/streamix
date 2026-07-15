const jwt = require("jsonwebtoken");

/**
 * Génère un JWT signé contenant l'id de l'utilisateur.
 * Ce token est renvoyé au frontend après inscription/connexion,
 * et devra être passé dans le header Authorization des requêtes protégées.
 */
function generateToken(userId) {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
}

module.exports = generateToken;
