const express = require("express");
const { getPopular, getTopRated, getDetails, getSeason } = require("../controllers/seriesController");
const { makeTrendingHandler } = require("../controllers/discoverController");

const router = express.Router();

router.get("/popular", getPopular);
router.get("/top-rated", getTopRated);
router.get("/trending", makeTrendingHandler("tv"));
router.get("/:id", getDetails);
router.get("/:id/season/:seasonNumber", getSeason);

module.exports = router;
