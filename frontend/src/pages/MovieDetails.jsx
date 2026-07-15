import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import MediaSlider from "../components/MediaSlider";
import FavoriteButton from "../components/FavoriteButton";
import { getMovieDetails } from "../services/movieService";
import { tmdbImage, formatYear, formatRuntime } from "../utils/tmdbImage";
import "./Details.css";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");

    getMovieDetails(id)
      .then((data) => {
        if (isMounted) setMovie(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || "Film introuvable.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return <Loader label="Chargement du film…" />;
  if (error) return <p className="status-message error container">{error}</p>;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find((v) => v.type === "Trailer" && v.site === "YouTube");
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];

  return (
    <div className="page">
      <div
        className="details-backdrop"
        style={{
          backgroundImage: movie.backdrop_path
            ? `linear-gradient(180deg, rgba(14,12,11,0.3) 0%, rgba(14,12,11,0.97) 95%), url(${tmdbImage(movie.backdrop_path, "original")})`
            : "none",
        }}
      >
        <div className="container details-header">
          <img
            className="details-poster"
            src={tmdbImage(movie.poster_path, "w342")}
            alt={movie.title}
          />
          <div className="details-info">
            <h1 className="details-title">{movie.title}</h1>
            <div className="details-meta">
              <span>{formatYear(movie.release_date)}</span>
              <span>{formatRuntime(movie.runtime)}</span>
              <span>★ {movie.vote_average?.toFixed(1)} ({movie.vote_count} votes)</span>
              <FavoriteButton
                item={{
                  tmdbId: movie.id,
                  mediaType: "movie",
                  title: movie.title,
                  posterPath: movie.poster_path,
                  voteAverage: movie.vote_average,
                }}
              />
            </div>
            <div className="details-genres">
              {movie.genres?.map((g) => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>
            <p className="details-overview">{movie.overview}</p>
            <p className="details-extra">
              {movie.production_countries?.map((c) => c.name).join(", ")} · {movie.spoken_languages?.map((l) => l.english_name).join(", ")}
            </p>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: "var(--space-5)" }}>
        {trailer && (
          <section className="media-slider">
            <h2 className="section-title">Bande-annonce</h2>
            <div className="details-trailer">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title="Bande-annonce"
                allowFullScreen
              />
            </div>
          </section>
        )}

        {cast.length > 0 && (
          <section className="media-slider">
            <h2 className="section-title">Casting principal</h2>
            <div className="cast-row">
              {cast.map((actor) => (
                <div key={actor.cast_id || actor.id} className="cast-card">
                  {actor.profile_path ? (
                    <img src={tmdbImage(actor.profile_path, "w185")} alt={actor.name} />
                  ) : (
                    <div className="cast-card-fallback">{actor.name}</div>
                  )}
                  <p className="cast-name">{actor.name}</p>
                  <p className="cast-role">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <MediaSlider title="Films similaires" items={similar} mediaType="movie" loading={false} />
      </div>
    </div>
  );
}
