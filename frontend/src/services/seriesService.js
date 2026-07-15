import api from "./api";

export async function getPopularSeries(page = 1) {
  const { data } = await api.get("/tv/popular", { params: { page } });
  return data;
}

export async function getTopRatedSeries(page = 1) {
  const { data } = await api.get("/tv/top-rated", { params: { page } });
  return data;
}

export async function getTrendingSeries() {
  const { data } = await api.get("/tv/trending");
  return data;
}

export async function getSeriesDetails(id) {
  const { data } = await api.get(`/tv/${id}`);
  return data;
}

export async function getSeasonDetails(id, seasonNumber) {
  const { data } = await api.get(`/tv/${id}/season/${seasonNumber}`);
  return data;
}
