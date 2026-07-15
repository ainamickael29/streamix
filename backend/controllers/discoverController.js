const tmdbService = require("../services/tmdbService");

/**
 * @route GET /api/search?query=...
 */
async function search(req, res, next) {
  try {
    const { query, page } = req.query;
    if (!query || !query.trim()) {
      return res.status(400).json({ message: "Le paramètre 'query' est requis." });
    }
    const data = await tmdbService.searchMulti(query.trim(), page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

/**
 * @route GET /api/movies/trending  et  /api/tv/trending
 * mediaType est déduit de la route par le controller appelant (voir routes).
 */
function makeTrendingHandler(mediaType) {
  return async function trending(req, res, next) {
    try {
      const data = await tmdbService.getTrending(mediaType, req.query.timeWindow || "week");
      res.json(data);
    } catch (error) {
      next(error);
    }
  };
}

module.exports = { search, makeTrendingHandler };
