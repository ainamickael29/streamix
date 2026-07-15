const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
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
    // Copie légère des infos d'affichage pour éviter un appel TMDb
    // à chaque fois qu'on affiche la liste de favoris.
    title: String,
    posterPath: String,
    voteAverage: Number,
  },
  { timestamps: true }
);

// Un même utilisateur ne peut pas ajouter deux fois le même contenu
favoriteSchema.index({ user: 1, tmdbId: 1, mediaType: 1 }, { unique: true });

module.exports = mongoose.model("Favorite", favoriteSchema);
