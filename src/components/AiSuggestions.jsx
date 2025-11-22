import "../styles/dashboard.css";
import { mockAISuggestions } from "../data/mock";

const AISuggestions = () => {
  const priorityColors = {
    high: "#DC2626",
    medium: "#F59E0B",
    low: "#10B981",
  };

  return (
    <div className="card fade-in">
      <h3 className="section-title">
        <span>🤖</span> Sugestões Inteligentes
      </h3>
      <div className="suggestions-container">
        {mockAISuggestions.map((suggestion, index) => (
          <div
            key={suggestion.id}
            className="suggestion-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className="suggestion-icon"
              style={{
                background: `${priorityColors[suggestion.priority]}20`,
                color: priorityColors[suggestion.priority],
              }}
            >
              {suggestion.icon}
            </div>
            <div className="suggestion-content">
              <h4 className="suggestion-title">{suggestion.title}</h4>
              <p className="suggestion-description">{suggestion.description}</p>
              <span className="suggestion-badge">
                {suggestion.priority === "high"
                  ? "Alta prioridade"
                  : suggestion.priority === "medium"
                  ? "Média prioridade"
                  : "Baixa prioridade"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AISuggestions;
