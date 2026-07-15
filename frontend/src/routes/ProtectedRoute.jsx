import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, initializing } = useAuth();

  if (initializing) return <Loader label="Vérification de la session…" />;
  if (!isAuthenticated) return <Navigate to="/connexion" replace />;

  return children;
}
