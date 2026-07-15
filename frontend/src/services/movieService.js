import api from "./api";

export async function getPopularMovies(page = 1) {
  const { data } = await api.get("/movies/popular", { params: { page } });
  return data;
}

export async function getTopRatedMovies(page = 1) {
  const { data } = await api.get("/movies/top-rated", { params: { page } });
  return data;
}

export async function getUpcomingMovies(page = 1) {
  const { data } = await api.get("/movies/upcoming", { params: { page } });
  return data;
}

export async function getTrendingMovies() {
  const { data } = await api.get("/movies/trending");
  return data;
}

export async function getMovieDetails(id) {
  const { data } = await api.get(`/movies/${id}`);
  return data;
}
