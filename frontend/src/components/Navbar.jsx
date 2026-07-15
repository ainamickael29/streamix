import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiSearch, FiUser, FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/recherche?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          STREAM<span>IX</span>
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Accueil</Link>
          <Link to="/films" onClick={() => setMenuOpen(false)}>Films</Link>
          <Link to="/series" onClick={() => setMenuOpen(false)}>Séries</Link>
          {isAuthenticated && (
            <Link to="/favoris" onClick={() => setMenuOpen(false)}>Favoris</Link>
          )}

          <form className="navbar-search" onSubmit={handleSearchSubmit}>
            <FiSearch />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Chercher un film, une série..."
              aria-label="Rechercher"
            />
          </form>

          {isAuthenticated ? (
            <div className="navbar-user">
              <Link to="/profil" className="navbar-user-link">
                <FiUser /> {user?.username}
              </Link>
              <button className="btn btn-ghost" onClick={logout}>
                Déconnexion
              </button>
            </div>
          ) : (
            <div className="navbar-user">
              <Link to="/connexion" className="btn btn-secondary">Connexion</Link>
              <Link to="/inscription" className="btn btn-primary">Inscription</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
