import "../styles/dashboard.css";
import { mockCheckIns, calculateAverage, calculateTrend } from "../data/mock";

const MetricsCards = () => {
  const metrics = [
    {
      title: "Humor Médio",
      value: calculateAverage(mockCheckIns, "mood"),
      icon: "😊",
      color: "#10B981",
      field: "mood",
    },
    {
      title: "Energia Média",
      value: calculateAverage(mockCheckIns, "energy"),
      icon: "⚡",
      color: "#F59E0B",
      field: "energy",
    },
    {
      title: "Nível de Estresse",
      value: calculateAverage(mockCheckIns, "stress"),
      icon: "😰",
      color: "#DC2626",
      field: "stress",
    },
    {
      title: "Foco Médio",
      value: calculateAverage(mockCheckIns, "focus"),
      icon: "🎯",
      color: "#3B82F6",
      field: "focus",
    },
    {
      title: "Produtividade",
      value: calculateAverage(mockCheckIns, "productivity"),
      icon: "📈",
      color: "#8B5CF6",
      field: "productivity",
    },
  ];

  return (
    <div className="dashboard-grid">
      {metrics.map((metric, index) => {
        const trend = calculateTrend(mockCheckIns, metric.field);
        const isPositive = metric.field === "stress" ? trend < 0 : trend > 0;

        return (
          <div
            key={index}
            className="card fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="card-header">
              <span className="card-title">{metric.title}</span>
              <div
                className="card-icon"
                style={{ background: `${metric.color}20`, color: metric.color }}
              >
                {metric.icon}
              </div>
            </div>
            <div className="card-value">{metric.value.toFixed(1)}</div>
            <div className="card-description">
              <span
                className={`card-trend ${isPositive ? "positive" : "negative"}`}
              >
                {isPositive ? "↑" : "↓"} {Math.abs(trend).toFixed(1)} pontos
              </span>{" "}
              vs. semana anterior
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MetricsCards;
