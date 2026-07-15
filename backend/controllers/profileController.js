const User = require("../models/User");
const Favorite = require("../models/Favorite");
const History = require("../models/History");
const Playlist = require("../models/Playlist");
const Comment = require("../models/Comment");

/**
 * Renvoie une vue d'ensemble du profil : infos de base + compteurs.
 * On évite de tout renvoyer en un bloc massif ; le frontend peut
 * ensuite appeler /api/favorites, /api/history etc. pour le détail.
 */
async function getProfile(req, res, next) {
  try {
    const userId = req.user._id;

    const [favoritesCount, historyCount, playlistsCount, commentsCount] = await Promise.all([
      Favorite.countDocuments({ user: userId }),
      History.countDocuments({ user: userId }),
      Playlist.countDocuments({ user: userId }),
      Comment.countDocuments({ user: userId }),
    ]);

    res.json({
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
      avatar: req.user.avatar,
      createdAt: req.user.createdAt,
      stats: { favoritesCount, historyCount, playlistsCount, commentsCount },
    });
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const { username, avatar } = req.body;

    const user = await User.findById(req.user._id);
    if (username) user.username = username;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.json({ id: user._id, username: user.username, email: user.email, avatar: user.avatar });
  } catch (error) {
    next(error);
  }
}

module.exports = { getProfile, updateProfile };
