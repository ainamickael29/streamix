const History = require("../models/History");

/**
 * Enregistre une consultation. Appelé automatiquement par le frontend
 * quand l'utilisateur ouvre une page de détail film/série.
 */
async function addToHistory(req, res, next) {
  try {
    const { tmdbId, mediaType, title, posterPath } = req.body;

    const entry = await History.create({
      user: req.user._id,
      tmdbId,
      mediaType,
      title,
      posterPath,
    });

    res.status(201).json(entry);
  } catch (error) {
    next(error);
  }
}

async function getHistory(req, res, next) {
  try {
    const history = await History.find({ user: req.user._id })
      .sort({ viewedAt: -1 })
      .limit(100);
    res.json(history);
  } catch (error) {
    next(error);
  }
}

async function clearHistory(req, res, next) {
  try {
    await History.deleteMany({ user: req.user._id });
    res.json({ message: "Historique vidé." });
  } catch (error) {
    next(error);
  }
}

module.exports = { addToHistory, getHistory, clearHistory };
