import { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import { addFavorite, removeFavorite } from "../services/favoriteService";
import "./FavoriteButton.css";

/**
 * Bouton coeur pour ajouter/retirer un favori.
 * `favoriteIds` (passé par le parent via contexte simplifié ici en prop)
 * n'est pas géré globalement pour rester simple : chaque bouton gère son
 * propre état local, initialisé à `false`. Pour une vraie liste de favoris
 * cohérente partout, voir la page Favoris qui recharge depuis le backend.
 */
export default function FavoriteButton({ item }) {
  const { isAuthenticated } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsFavorite(false);
  }, [item.tmdbId, item.mediaType]);

  async function toggleFavorite(e) {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      alert("Connecte-toi pour ajouter des favoris.");
      return;
    }

    setLoading(true);
    try {
      if (isFavorite) {
        await removeFavorite(item.mediaType, item.tmdbId);
        setIsFavorite(false);
      } else {
        await addFavorite(item);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error("Erreur favoris :", error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      className={`favorite-btn ${isFavorite ? "active" : ""}`}
      onClick={toggleFavorite}
      disabled={loading}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <FiHeart />
    </button>
  );
}
