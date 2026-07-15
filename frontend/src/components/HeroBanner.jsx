import { Link } from "react-router-dom";
import { FiPlay, FiInfo } from "react-icons/fi";
import { tmdbImage } from "../utils/tmdbImage";
import "./HeroBanner.css";

export default function HeroBanner({ item }) {
  if (!item) return null;

  const title = item.title || item.name;
  const detailPath = item.title ? `/films/${item.id}` : `/series/${item.id}`;

  return (
    <section
      className="hero-banner"
      style={{
        backgroundImage: item.backdrop_path
          ? `linear-gradient(180deg, rgba(14,12,11,0.2) 0%, rgba(14,12,11,0.95) 92%), url(${tmdbImage(item.backdrop_path, "original")})`
          : "none",
      }}
    >
      <div className="hero-banner-content container">
        <p className="eyebrow">Tendance cette semaine</p>
        <h1 className="hero-banner-title">{title}</h1>
        <p className="hero-banner-overview">
          {item.overview?.slice(0, 220)}
          {item.overview?.length > 220 ? "…" : ""}
        </p>
        <div className="hero-banner-actions">
          <Link to={detailPath} className="btn btn-primary">
            <FiPlay /> Voir la fiche
          </Link>
          <Link to={detailPath} className="btn btn-secondary">
            <FiInfo /> Plus d'infos
          </Link>
        </div>
      </div>
    </section>
  );
}
