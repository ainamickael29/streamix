import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";
import { searchMulti } from "../services/searchService";

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    let isMounted = true;
    setLoading(true);
    setError("");

    searchMulti(query)
      .then((data) => {
        if (isMounted) setResults(data.results || []);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || "Erreur pendant la recherche.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [query]);

  // TMDb /search/multi renvoie aussi des "person" : on ne garde que films et séries
  const filtered = results.filter((r) => r.media_type === "movie" || r.media_type === "tv");

  return (
    <div className="page container" style={{ paddingTop: "var(--space-5)" }}>
      <h1 className="section-title">
        {query ? `Résultats pour « ${query} »` : "Recherche"}
      </h1>

      {loading && <Loader label="Recherche en cours…" />}
      {error && <p className="status-message error">{error}</p>}
      {!loading && !error && query && filtered.length === 0 && (
        <p className="status-message">Aucun résultat pour cette recherche.</p>
      )}

      <div className="search-grid">
        {filtered.map((item) => (
          <MovieCard key={`${item.media_type}-${item.id}`} item={item} mediaType={item.media_type} />
        ))}
      </div>
    </div>
  );
}
