import "./Loader.css";

export default function Loader({ label = "Chargement…" }) {
  return (
    <div className="loader">
      <div className="loader-spinner" />
      <span>{label}</span>
    </div>
  );
}
