const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

/**
 * Construit l'URL complète d'une image TMDb à partir de son chemin relatif.
 * Le backend renvoie déjà les données brutes de TMDb (poster_path, backdrop_path),
 * donc c'est au frontend de composer l'URL finale avec la taille voulue.
 */
export function tmdbImage(path, size = "w500") {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

export function formatYear(dateString) {
  if (!dateString) return "—";
  return dateString.slice(0, 4);
}

export function formatRuntime(minutes) {
  if (!minutes) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h${m.toString().padStart(2, "0")}`;
}
