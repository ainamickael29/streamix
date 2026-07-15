import { useEffect, useState } from "react";
import HeroBanner from "../components/HeroBanner";
import MediaSlider from "../components/MediaSlider";
import { getPopularMovies, getTopRatedMovies, getUpcomingMovies, getTrendingMovies } from "../services/movieService";
import { getPopularSeries, getTopRatedSeries } from "../services/seriesService";

export default function Home() {
  const [sections, setSections] = useState({
    trending: [],
    popularMovies: [],
    topRatedMovies: [],
    upcomingMovies: [],
    popularSeries: [],
    topRatedSeries: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadHome() {
      try {
        const [trending, popularMovies, topRatedMovies, upcomingMovies, popularSeries, topRatedSeries] =
          await Promise.all([
            getTrendingMovies(),
            getPopularMovies(),
            getTopRatedMovies(),
            getUpcomingMovies(),
            getPopularSeries(),
            getTopRatedSeries(),
          ]);

        if (!isMounted) return;

        setSections({
          trending: trending.results || [],
          popularMovies: popularMovies.results || [],
          topRatedMovies: topRatedMovies.results || [],
          upcomingMovies: upcomingMovies.results || [],
          popularSeries: popularSeries.results || [],
          topRatedSeries: topRatedSeries.results || [],
        });
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || "Impossible de charger le catalogue.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadHome();
    return () => {
      isMounted = false;
    };
  }, []);

  const heroItem = sections.trending[0];

  return (
    <div className="page">
      <HeroBanner item={heroItem} />

      <div className="container" style={{ marginTop: "var(--space-5)" }}>
        {error && <p className="status-message error">{error}</p>}

        <MediaSlider title="Tendances" items={sections.trending} mediaType="movie" loading={loading} />
        <MediaSlider title="Films populaires" items={sections.popularMovies} mediaType="movie" loading={loading} />
        <MediaSlider title="Films les mieux notés" items={sections.topRatedMovies} mediaType="movie" loading={loading} />
        <MediaSlider title="Films à venir" items={sections.upcomingMovies} mediaType="movie" loading={loading} />
        <MediaSlider title="Séries populaires" items={sections.popularSeries} mediaType="tv" loading={loading} />
        <MediaSlider title="Séries les mieux notées" items={sections.topRatedSeries} mediaType="tv" loading={loading} />
      </div>
    </div>
  );
}
