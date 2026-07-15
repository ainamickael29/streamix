import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page container" style={{ textAlign: "center", paddingTop: "var(--space-6)" }}>
      <h1 className="section-title" style={{ fontSize: "3rem" }}>404</h1>
      <p className="status-message">Cette page n'existe pas ou plus.</p>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </div>
  );
}
