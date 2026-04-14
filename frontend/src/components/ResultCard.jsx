import "./ResultCard.css";

export default function ResultCard({ title, children }) {
  return (
    <div className="result-card">
      <div className="result-card-header">
        <h2>{title}</h2>
      </div>

      <div className="result-card-body">
        {children}
      </div>
    </div>
  );
}