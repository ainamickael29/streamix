import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import MovieCard from "./MovieCard";
import "./MediaSlider.css";

/**
 * Slider horizontal générique. Reçoit une liste d'items TMDb + le mediaType
 * ("movie" ou "tv") pour savoir vers quelle route de détail pointer.
 * Pendant le chargement, affiche des squelettes à la place des cartes.
 */
export default function MediaSlider({ title, items, mediaType, loading }) {
  const trackRef = useRef(null);

  function scrollBy(distance) {
    trackRef.current?.scrollBy({ left: distance, behavior: "smooth" });
  }

  return (
    <section className="media-slider">
      <div className="media-slider-header">
        <h2 className="section-title">{title}</h2>
        <div className="media-slider-controls">
          <button aria-label="Précédent" onClick={() => scrollBy(-600)}>
            <FiChevronLeft />
          </button>
          <button aria-label="Suivant" onClick={() => scrollBy(600)}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="media-slider-track" ref={trackRef}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="media-slider-skeleton" />
            ))
          : items.map((item) => (
              <div className="media-slider-item" key={item.id}>
                <MovieCard item={item} mediaType={mediaType} />
              </div>
            ))}
      </div>
    </section>
  );
}
