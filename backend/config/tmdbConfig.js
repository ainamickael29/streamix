/**
 * Configuration centralisée pour tout ce qui touche à TMDb.
 * Regrouper ces valeurs ici évite de disperser des chaînes en dur
 * dans les services et controllers.
 */
module.exports = {
  BASE_URL: process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3",
  IMAGE_BASE_URL: process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p",
  DEFAULT_LANGUAGE: "fr-FR",
  POSTER_SIZE: "w500",
  BACKDROP_SIZE: "original",
};
