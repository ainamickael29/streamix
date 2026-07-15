import { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import Loader from "../components/Loader";
import { getFavorites, removeFavorite } from "../services/favoriteService";
import { tmdbImage, formatYear } from "../utils/tmdbImage";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getFavorites()
      .then(setFavorites)
      .catch((err) => setError(err.response?.data?.message || "Impossible de charger les favoris."))
      .finally(() => setLoading(false));
  }, []);

  async function handleRemove(fav) {
    try {
      await removeFavorite(fav.mediaType, fav.tmdbId);
      setFavorites((prev) => prev.filter((f) => f._id !== fav._id));
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="page container" style={{ paddingTop: "var(--space-5)" }}>
      <h1 className="section-title">Mes favoris</h1>

      {loading && <Loader label="Chargement des favoris…" />}
      {error && <p className="status-message error">{error}</p>}
      {!loading && !error && favorites.length === 0 && (
        <p className="status-message">
          Aucun favori pour l'instant. Explore le catalogue et clique sur le cœur d'un film ou d'une série.
        </p>
      )}

      <div className="grid-page">
        {favorites.map((fav) => {
          const detailPath = fav.mediaType === "tv" ? `/series/${fav.tmdbId}` : `/films/${fav.tmdbId}`;
          return (
            <article className="movie-card" key={fav._id}>
              <Link to={detailPath} className="movie-card-poster-link">
                {fav.posterPath ? (
                  <img className="movie-card-poster" src={tmdbImage(fav.posterPath, "w342")} alt={fav.title} />
                ) : (
                  <div className="movie-card-poster movie-card-poster-fallback">{fav.title}</div>
                )}
              </Link>
              <div className="movie-card-body">
                <Link to={detailPath} className="movie-card-title">{fav.title}</Link>
                <div className="movie-card-meta">
                  <span>{fav.voteAverage ? `★ ${fav.voteAverage.toFixed(1)}` : ""}</span>
                  <button className="favorite-btn active" onClick={() => handleRemove(fav)} aria-label="Retirer des favoris">
                    <FiHeart />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
