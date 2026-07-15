const User = require("../models/User");
const generateToken = require("../utils/generateToken");

/**
 * @route   POST /api/auth/register
 * @desc    Inscription d'un nouvel utilisateur
 */
async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) {
      return res.status(409).json({ message: "Email ou pseudo déjà utilisé." });
    }

    const user = await User.create({ username, email, password });

    res.status(201).json({
      user: { id: user._id, username: user.username, email: user.email, avatar: user.avatar },
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @route   POST /api/auth/login
 * @desc    Connexion d'un utilisateur existant
 */
async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis." });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect." });
    }

    res.json({
      user: { id: user._id, username: user.username, email: user.email, avatar: user.avatar },
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
}

/**
 * @route   POST /api/auth/logout
 * @desc    Déconnexion — côté JWT stateless, on se contente de confirmer
 *          côté serveur ; le frontend supprime le token de son côté.
 */
function logout(req, res) {
  res.json({ message: "Déconnecté avec succès." });
}

module.exports = { register, login, logout };
