const Favorite = require("../models/Favorite");

async function addFavorite(req, res, next) {
  try {
    const { tmdbId, mediaType, title, posterPath, voteAverage } = req.body;

    const favorite = await Favorite.create({
      user: req.user._id,
      tmdbId,
      mediaType,
      title,
      posterPath,
      voteAverage,
    });

    res.status(201).json(favorite);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Déjà dans les favoris." });
    }
    next(error);
  }
}

async function removeFavorite(req, res, next) {
  try {
    const { tmdbId, mediaType } = req.params;
    await Favorite.findOneAndDelete({
      user: req.user._id,
      tmdbId,
      mediaType,
    });
    res.json({ message: "Retiré des favoris." });
  } catch (error) {
    next(error);
  }
}

async function getFavorites(req, res, next) {
  try {
    const favorites = await Favorite.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(favorites);
  } catch (error) {
    next(error);
  }
}

module.exports = { addFavorite, removeFavorite, getFavorites };
