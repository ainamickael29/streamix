const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tmdbId: {
      type: Number,
      required: true,
    },
    mediaType: {
      type: String,
      enum: ["movie", "tv"],
      required: true,
    },
    title: String,
    posterPath: String,
    viewedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Index pour retrouver rapidement l'historique d'un utilisateur, du plus récent au plus ancien
historySchema.index({ user: 1, viewedAt: -1 });

module.exports = mongoose.model("History", historySchema);
