import "../styles/dashboard.css";
import { mockCheckIns } from "../data/mock";

const HistoryList = () => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="card fade-in">
      <h3 className="section-title">
        <span>📊</span> Histórico de Check-ins
      </h3>
      <div className="history-list">
        {mockCheckIns.slice(0, 5).map((checkIn) => (
          <div key={checkIn.id} className="history-item">
            <span className="history-date">{formatDate(checkIn.date)}</span>
            <div className="history-metrics">
              <div className="history-metric">
                😊 <span className="history-metric-value">{checkIn.mood}</span>
              </div>
              <div className="history-metric">
                ⚡{" "}
                <span className="history-metric-value">{checkIn.energy}</span>
              </div>
              <div className="history-metric">
                😰{" "}
                <span className="history-metric-value">{checkIn.stress}</span>
              </div>
              <div className="history-metric">
                🎯 <span className="history-metric-value">{checkIn.focus}</span>
              </div>
              <div className="history-metric">
                📈{" "}
                <span className="history-metric-value">
                  {checkIn.productivity}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryList;
