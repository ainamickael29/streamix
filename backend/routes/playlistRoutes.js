const express = require("express");
const {
  createPlaylist,
  getPlaylists,
  addItemToPlaylist,
  removeItemFromPlaylist,
  deletePlaylist,
} = require("../controllers/playlistController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getPlaylists);
router.post("/", createPlaylist);
router.post("/:id/items", addItemToPlaylist);
router.delete("/:id/items/:mediaType/:tmdbId", removeItemFromPlaylist);
router.delete("/:id", deletePlaylist);

module.exports = router;
