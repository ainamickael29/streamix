const Playlist = require("../models/Playlist");

async function createPlaylist(req, res, next) {
  try {
    const { name } = req.body;
    const playlist = await Playlist.create({ user: req.user._id, name, items: [] });
    res.status(201).json(playlist);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Une liste avec ce nom existe déjà." });
    }
    next(error);
  }
}

async function getPlaylists(req, res, next) {
  try {
    const playlists = await Playlist.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(playlists);
  } catch (error) {
    next(error);
  }
}

async function addItemToPlaylist(req, res, next) {
  try {
    const { tmdbId, mediaType, title, posterPath } = req.body;
    const playlist = await Playlist.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $push: { items: { tmdbId, mediaType, title, posterPath } } },
      { new: true }
    );
    if (!playlist) return res.status(404).json({ message: "Liste introuvable." });
    res.json(playlist);
  } catch (error) {
    next(error);
  }
}

async function removeItemFromPlaylist(req, res, next) {
  try {
    const { id, tmdbId, mediaType } = req.params;
    const playlist = await Playlist.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { $pull: { items: { tmdbId: Number(tmdbId), mediaType } } },
      { new: true }
    );
    if (!playlist) return res.status(404).json({ message: "Liste introuvable." });
    res.json(playlist);
  } catch (error) {
    next(error);
  }
}

async function deletePlaylist(req, res, next) {
  try {
    const playlist = await Playlist.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!playlist) return res.status(404).json({ message: "Liste introuvable." });
    res.json({ message: "Liste supprimée." });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createPlaylist,
  getPlaylists,
  addItemToPlaylist,
  removeItemFromPlaylist,
  deletePlaylist,
};
