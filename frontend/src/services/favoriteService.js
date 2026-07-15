import api from "./api";

export async function getFavorites() {
  const { data } = await api.get("/favorites");
  return data;
}

export async function addFavorite(item) {
  const { data } = await api.post("/favorites", item);
  return data;
}

export async function removeFavorite(mediaType, tmdbId) {
  const { data } = await api.delete(`/favorites/${mediaType}/${tmdbId}`);
  return data;
}
