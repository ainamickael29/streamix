const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Protège une route : vérifie la présence et la validité du JWT
 * dans le header "Authorization: Bearer <token>", puis attache
 * l'utilisateur trouvé à req.user pour les controllers suivants.
 */
async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Non autorisé, token manquant." });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "Utilisateur introuvable." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalide ou expiré." });
  }
}

module.exports = { protect };
