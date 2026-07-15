const express = require("express");
const {
  createComment,
  getCommentsForTitle,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

// Lecture publique : n'importe qui peut lire les commentaires d'un titre
router.get("/:mediaType/:tmdbId", getCommentsForTitle);

// Écriture : nécessite d'être connecté
router.post("/", protect, createComment);
router.put("/:id", protect, updateComment);
router.delete("/:id", protect, deleteComment);

module.exports = router;
