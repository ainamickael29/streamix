const express = require("express");
const { getPopular, getTopRated, getUpcoming, getDetails } = require("../controllers/movieController");
const { makeTrendingHandler } = require("../controllers/discoverController");

const router = express.Router();

router.get("/popular", getPopular);
router.get("/top-rated", getTopRated);
router.get("/upcoming", getUpcoming);
router.get("/trending", makeTrendingHandler("movie"));
router.get("/:id", getDetails);

module.exports = router;
