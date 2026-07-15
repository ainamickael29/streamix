const tmdbService = require("../services/tmdbService");

async function getPopular(req, res, next) {
  try {
    const data = await tmdbService.getPopularSeries(req.query.page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getTopRated(req, res, next) {
  try {
    const data = await tmdbService.getTopRatedSeries(req.query.page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getDetails(req, res, next) {
  try {
    const data = await tmdbService.getSeriesDetails(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getSeason(req, res, next) {
  try {
    const data = await tmdbService.getSeasonDetails(req.params.id, req.params.seasonNumber);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { getPopular, getTopRated, getDetails, getSeason };
