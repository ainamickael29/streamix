import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import MediaSlider from "../components/MediaSlider";
import FavoriteButton from "../components/FavoriteButton";
import { getSeriesDetails } from "../services/seriesService";
import { tmdbImage, formatYear } from "../utils/tmdbImage";
import "./Details.css";

export default function SeriesDetails() {
  const { id } = useParams();
  const [series, setSeries] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");

    getSeriesDetails(id)
      .then((data) => {
        if (isMounted) setSeries(data);
      })
      .catch((err) => {
        if (isMounted) setError(err.response?.data?.message || "Série introuvable.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) return <Loader label="Chargement de la série…" />;
  if (error) return <p className="status-message error container">{error}</p>;
  if (!series) return null;

  const trailer = series.videos?.results?.find((v) => v.type === "Trailer" && v.site === "YouTube");
  const cast = series.credits?.cast?.slice(0, 10) || [];
  const similar = series.similar?.results?.slice(0, 12) || [];

  return (
    <div className="page">
      <div
        className="details-backdrop"
        style={{
          backgroundImage: series.backdrop_path
            ? `linear-gradient(180deg, rgba(14,12,11,0.3) 0%, rgba(14,12,11,0.97) 95%), url(${tmdbImage(series.backdrop_path, "original")})`
            : "none",
        }}
      >
        <div className="container details-header">
          <img
            className="details-poster"
            src={tmdbImage(series.poster_path, "w342")}
            alt={series.name}
          />
          <div className="details-info">
            <h1 className="details-title">{series.name}</h1>
            <div className="details-meta">
              <span>{formatYear(series.first_air_date)}</span>
              <span>{series.number_of_seasons} saison(s)</span>
              <span>{series.number_of_episodes} épisodes</span>
              <span>★ {series.vote_average?.toFixed(1)} ({series.vote_count} votes)</span>
              <FavoriteButton
                item={{
                  tmdbId: series.id,
                  mediaType: "tv",
                  title: series.name,
                  posterPath: series.poster_path,
                  voteAverage: series.vote_average,
                }}
              />
            </div>
            <div className="details-genres">
              {series.genres?.map((g) => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>
            <p className="details-overview">{series.overview}</p>
          </div>
        </div>
      </div>

      <div className="container" style={{ marginTop: "var(--space-5)" }}>
        {series.seasons?.length > 0 && (
          <section className="media-slider">
            <h2 className="section-title">Saisons</h2>
            <div className="cast-row">
              {series.seasons.map((season) => (
                <div key={season.id} className="cast-card">
                  {season.poster_path ? (
                    <img src={tmdbImage(season.poster_path, "w185")} alt={season.name} />
                  ) : (
                    <div className="cast-card-fallback">{season.name}</div>
                  )}
                  <p className="cast-name">{season.name}</p>
                  <p className="cast-role">{season.episode_count} épisodes</p>
                </div>
              ))}
            </div>
          </section>
        )}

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
                <div key={actor.id} className="cast-card">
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

        <MediaSlider title="Séries similaires" items={similar} mediaType="tv" loading={false} />
      </div>
    </div>
  );
}
