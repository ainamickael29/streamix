const axios = require("axios");
const tmdbConfig = require("../config/tmdbConfig");

/**
 * Client axios pré-configuré pour TMDb.
 * Le frontend ne doit jamais voir cette clé : elle vit uniquement ici,
 * côté serveur, chargée depuis les variables d'environnement.
 */
const tmdbClient = axios.create({
  baseURL: tmdbConfig.BASE_URL,
  params: {
    api_key: process.env.TMDB_API_KEY,
    language: tmdbConfig.DEFAULT_LANGUAGE,
  },
  timeout: 8000,
});

// ---------------------------------------------------------------------------
// Configuration du comportement de résilience (surchargeable via .env si besoin)
// ---------------------------------------------------------------------------
const MAX_RETRIES = Number(process.env.TMDB_MAX_RETRIES) || 3;
const BASE_DELAY_MS = 300;
const MAX_DELAY_MS = 4000;

// Codes d'erreur réseau Node.js considérés comme transitoires (pas la faute de TMDb)
const RETRYABLE_NETWORK_CODES = new Set([
  "ENOTFOUND",   // DNS n'a pas résolu le nom de domaine
  "ECONNRESET",  // connexion coupée brutalement
  "ECONNREFUSED",// rien n'écoutait à l'autre bout
  "ETIMEDOUT",   // délai réseau bas niveau dépassé
  "EAI_AGAIN",   // échec DNS temporaire
  "ECONNABORTED",// timeout axios lui-même
]);

// Codes HTTP TMDb pour lesquels réessayer a du sens :
// 429 = trop de requêtes (on doit ralentir, pas insister bêtement)
// 500/502/503/504 = souci temporaire côté serveur TMDb
const RETRYABLE_HTTP_STATUS = new Set([429, 500, 502, 503, 504]);

function isRetryable(error) {
  if (error.response) {
    return RETRYABLE_HTTP_STATUS.has(error.response.status);
  }
  // Pas de réponse du tout => problème réseau/DNS/timeout
  return RETRYABLE_NETWORK_CODES.has(error.code);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Calcule le délai avant la prochaine tentative : backoff exponentiel
 * (300ms, 600ms, 1200ms...) plafonné à MAX_DELAY_MS, avec un peu de
 * "jitter" aléatoire pour éviter que plusieurs requêtes en échec ne
 * retentent toutes exactement à la même milliseconde.
 */
function computeBackoffDelay(attempt, retryAfterHeader) {
  if (retryAfterHeader) {
    const seconds = Number(retryAfterHeader);
    if (!Number.isNaN(seconds)) return seconds * 1000;
  }
  const exponential = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);
  const jitter = Math.random() * 150;
  return exponential + jitter;
}

// ---------------------------------------------------------------------------
// Petit "circuit breaker" : si TMDb (ou le réseau) enchaîne trop d'échecs,
// on arrête d'essayer pendant quelques secondes plutôt que de continuer à
// insister à chaque requête utilisateur — ça évite de ralentir toute
// l'application quand TMDb est clairement indisponible.
// ---------------------------------------------------------------------------
const BREAKER_FAILURE_THRESHOLD = 5;
const BREAKER_COOLDOWN_MS = 20_000;

let consecutiveFailures = 0;
let breakerOpenedAt = null;

function isBreakerOpen() {
  if (!breakerOpenedAt) return false;
  const stillCooling = Date.now() - breakerOpenedAt < BREAKER_COOLDOWN_MS;
  if (!stillCooling) {
    // Fin du temps de repos : on referme le disjoncteur et on redonne une chance.
    breakerOpenedAt = null;
    consecutiveFailures = 0;
  }
  return stillCooling;
}

function recordSuccess() {
  consecutiveFailures = 0;
  breakerOpenedAt = null;
}

function recordFailure() {
  consecutiveFailures += 1;
  if (consecutiveFailures >= BREAKER_FAILURE_THRESHOLD && !breakerOpenedAt) {
    breakerOpenedAt = Date.now();
    console.error(
      `[TMDb] Trop d'échecs consécutifs (${consecutiveFailures}) : pause de ${BREAKER_COOLDOWN_MS / 1000}s avant nouvel essai.`
    );
  }
}

/**
 * Homogénéise toutes les erreurs (réseau ou TMDb) en une erreur simple
 * avec un statusCode HTTP cohérent, exploitable directement par errorHandler.
 */
function toAppError(error, context) {
  if (error.response) {
    const status = error.response.status;
    const message = error.response.data?.status_message || `Erreur TMDb (${context})`;
    const err = new Error(message);
    err.statusCode = status;
    return err;
  }

  console.error(`[TMDb] Échec réseau définitif sur ${context} :`, error.code, "|", error.message);
  const err = new Error(
    "Impossible de contacter TMDb (problème réseau). Vérifie ta connexion internet et réessaie."
  );
  err.statusCode = 503;
  return err;
}

/**
 * Exécute une requête TMDb avec :
 *  - un circuit breaker (coupe court si TMDb semble en panne)
 *  - des tentatives multiples avec backoff exponentiel + jitter
 *  - une distinction claire entre erreurs à réessayer et erreurs définitives
 */
async function requestWithRetry(requestFn, context) {
  if (isBreakerOpen()) {
    const err = new Error(
      "TMDb semble indisponible pour le moment (trop d'échecs récents). Réessaie dans quelques secondes."
    );
    err.statusCode = 503;
    throw err;
  }

  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const result = await requestFn();
      recordSuccess();
      return result;
    } catch (error) {
      lastError = error;

      if (!isRetryable(error) || attempt === MAX_RETRIES) {
        recordFailure();
        break;
      }

      const delay = computeBackoffDelay(attempt, error.response?.headers?.["retry-after"]);
      console.warn(
        `[TMDb] Tentative ${attempt + 1}/${MAX_RETRIES} échouée pour ${context} ` +
          `(${error.code || error.response?.status}), nouvel essai dans ${Math.round(delay)}ms…`
      );
      await sleep(delay);
    }
  }

  throw toAppError(lastError, context);
}

const tmdbService = {
  // ---------- FILMS ----------
  async getPopularMovies(page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/movie/popular", { params: { page } });
      return data;
    }, "getPopularMovies");
  },

  async getTopRatedMovies(page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/movie/top_rated", { params: { page } });
      return data;
    }, "getTopRatedMovies");
  },

  async getUpcomingMovies(page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/movie/upcoming", { params: { page } });
      return data;
    }, "getUpcomingMovies");
  },

  async getMovieDetails(movieId) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get(`/movie/${movieId}`, {
        params: { append_to_response: "credits,videos,images,similar" },
      });
      return data;
    }, "getMovieDetails");
  },

  // ---------- SÉRIES ----------
  async getPopularSeries(page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/tv/popular", { params: { page } });
      return data;
    }, "getPopularSeries");
  },

  async getTopRatedSeries(page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/tv/top_rated", { params: { page } });
      return data;
    }, "getTopRatedSeries");
  },

  async getSeriesDetails(seriesId) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get(`/tv/${seriesId}`, {
        params: { append_to_response: "credits,videos,images,similar" },
      });
      return data;
    }, "getSeriesDetails");
  },

  async getSeasonDetails(seriesId, seasonNumber) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get(`/tv/${seriesId}/season/${seasonNumber}`);
      return data;
    }, "getSeasonDetails");
  },

  // ---------- TENDANCES / NOUVEAUTÉS ----------
  async getTrending(mediaType = "all", timeWindow = "week") {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get(`/trending/${mediaType}/${timeWindow}`);
      return data;
    }, "getTrending");
  },

  // ---------- RECHERCHE ----------
  async searchMulti(query, page = 1) {
    return requestWithRetry(async () => {
      const { data } = await tmdbClient.get("/search/multi", {
        params: { query, page, include_adult: false },
      });
      return data;
    }, "searchMulti");
  },
};

module.exports = tmdbService;
