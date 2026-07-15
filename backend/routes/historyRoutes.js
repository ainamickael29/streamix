const express = require("express");
const { addToHistory, getHistory, clearHistory } = require("../controllers/historyController");
const { protect } = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getHistory);
router.post("/", addToHistory);
router.delete("/", clearHistory);

module.exports = router;
