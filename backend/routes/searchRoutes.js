const express = require("express");
const { search } = require("../controllers/discoverController");

const router = express.Router();

router.get("/", search);

module.exports = router;
