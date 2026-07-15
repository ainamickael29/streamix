import api from "./api";

export async function searchMulti(query, page = 1) {
  const { data } = await api.get("/search", { params: { query, page } });
  return data;
}
