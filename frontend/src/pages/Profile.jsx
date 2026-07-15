import { useEffect, useState } from "react";
import { FiUser, FiHeart, FiClock, FiList, FiMessageSquare } from "react-icons/fi";
import Loader from "../components/Loader";
import { getProfile } from "../services/authService";
import "./Profile.css";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(setProfile)
      .catch((err) => setError(err.response?.data?.message || "Impossible de charger le profil."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Chargement du profil…" />;
  if (error) return <p className="status-message error container">{error}</p>;
  if (!profile) return null;

  return (
    <div className="page container" style={{ paddingTop: "var(--space-5)" }}>
      <div className="profile-header">
        <div className="profile-avatar">
          <FiUser size={32} />
        </div>
        <div>
          <h1 className="section-title" style={{ marginBottom: 4 }}>{profile.username}</h1>
          <p className="status-message" style={{ padding: 0 }}>{profile.email}</p>
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat-card">
          <FiHeart /> <span>{profile.stats.favoritesCount}</span> Favoris
        </div>
        <div className="profile-stat-card">
          <FiClock /> <span>{profile.stats.historyCount}</span> Vus récemment
        </div>
        <div className="profile-stat-card">
          <FiList /> <span>{profile.stats.playlistsCount}</span> Listes
        </div>
        <div className="profile-stat-card">
          <FiMessageSquare /> <span>{profile.stats.commentsCount}</span> Commentaires
        </div>
      </div>
    </div>
  );
}
