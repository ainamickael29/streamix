import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import { getPopularMovies } from "../services/movieService";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    getPopularMovies(page)
      .then((data) => {
        if (!isMounted) return;
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || "Erreur de chargement.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [page]);

  return (
    <div className="page container" style={{ paddingTop: "var(--space-5)" }}>
      <h1 className="section-title">Films populaires</h1>

      {loading && <Loader />}
      {error && <p className="status-message error">{error}</p>}

      <div className="grid-page">
        {movies.map((movie) => (
          <MovieCard key={movie.id} item={movie} mediaType="movie" />
        ))}
      </div>

      <div className="pagination">
        <button
          className="btn btn-secondary"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Précédent
        </button>
        <span>Page {page} / {Math.min(totalPages, 500)}</span>
        <button
          className="btn btn-secondary"
          disabled={page >= Math.min(totalPages, 500)}
          onClick={() => setPage((p) => p + 1)}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
