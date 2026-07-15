const tmdbService = require("../services/tmdbService");

async function getPopular(req, res, next) {
  try {
    const data = await tmdbService.getPopularMovies(req.query.page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getTopRated(req, res, next) {
  try {
    const data = await tmdbService.getTopRatedMovies(req.query.page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getUpcoming(req, res, next) {
  try {
    const data = await tmdbService.getUpcomingMovies(req.query.page);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getDetails(req, res, next) {
  try {
    const data = await tmdbService.getMovieDetails(req.params.id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

module.exports = { getPopular, getTopRated, getUpcoming, getDetails };
