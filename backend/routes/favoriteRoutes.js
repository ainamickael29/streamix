const express = require("express");
const { addFavorite, removeFavorite, getFavorites } = require("../controllers/favoriteController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(protect); // toutes les routes favoris nécessitent d'être connecté

router.get("/", getFavorites);
router.post("/", addFavorite);
router.delete("/:mediaType/:tmdbId", removeFavorite);

module.exports = router;
