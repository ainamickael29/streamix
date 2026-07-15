import { Link } from "react-router-dom";
import { FiStar } from "react-icons/fi";
import { tmdbImage, formatYear } from "../utils/tmdbImage";
import FavoriteButton from "./FavoriteButton";
import "./MovieCard.css";

/**
 * Carte générique pour un film ou une série.
 * `item` est l'objet brut renvoyé par TMDb (via notre backend) :
 * il a `title` (film) ou `name` (série), `release_date` ou `first_air_date`, etc.
 */
export default function MovieCard({ item, mediaType }) {
  const title = item.title || item.name;
  const date = item.release_date || item.first_air_date;
  const detailPath = mediaType === "tv" ? `/series/${item.id}` : `/films/${item.id}`;

  return (
    <article className="movie-card">
      <Link to={detailPath} className="movie-card-poster-link">
        {item.poster_path ? (
          <img
            className="movie-card-poster"
            src={tmdbImage(item.poster_path, "w342")}
            alt={title}
            loading="lazy"
          />
        ) : (
          <div className="movie-card-poster movie-card-poster-fallback">{title}</div>
        )}
        <span className="movie-card-rating">
          <FiStar /> {item.vote_average ? item.vote_average.toFixed(1) : "–"}
        </span>
      </Link>

      <div className="movie-card-body">
        <Link to={detailPath} className="movie-card-title">
          {title}
        </Link>
        <div className="movie-card-meta">
          <span>{formatYear(date)}</span>
          <FavoriteButton
            item={{
              tmdbId: item.id,
              mediaType,
              title,
              posterPath: item.poster_path,
              voteAverage: item.vote_average,
            }}
          />
        </div>
      </div>
    </article>
  );
}
