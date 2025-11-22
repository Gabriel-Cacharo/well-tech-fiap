import { useState } from "react";
import "../styles/dashboard.css";
import CheckInForm from "../components/CheckinForm";
import MetricsCards from "../components/MetricsCard";
import ProductivityChart from "../components/ProductivityChart";
import AISuggestions from "../components/AiSuggestions";
import HistoryList from "../components/HistoryList";
import WorkTimer from "../components/WorkTimer";
import EmployeesTable from "../components/EmployeesTable";
import { getOverallStatus, mockCheckIns } from "../data/mock";

const Dashboard = () => {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const status = getOverallStatus(mockCheckIns);

  const statusMessages = {
    excellent: {
      title: "Excelente!",
      message: "Você está indo muito bem! Continue assim.",
    },
    good: {
      title: "Bom trabalho!",
      message: "Suas métricas estão saudáveis. Mantenha o equilíbrio.",
    },
    moderate: {
      title: "Atenção!",
      message:
        "Alguns indicadores precisam de atenção. Que tal fazer uma pausa?",
    },
    poor: {
      title: "Alerta de Bem-estar",
      message:
        "Seus níveis estão baixos. Recomendamos pausas e autocuidado hoje.",
    },
  };

  const handleCheckInSubmit = (data) => {
    console.log("Check-in realizado:", data);
    setShowCheckIn(false);
    alert("Check-in realizado com sucesso! ✅");
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          <div className="dashboard-logo-icon">🧠</div>
          <span>WellTech</span>
        </div>
        <div className="dashboard-user">
          <span>Maria Silva</span>
          <div className="dashboard-user-avatar">MS</div>
        </div>
      </header>

      <main className="dashboard-main">
        <h1 className="dashboard-title">Dashboard de Bem-estar</h1>
        <p className="dashboard-subtitle">
          Monitore sua saúde mental e produtividade com inteligência artificial
        </p>

        {status === "moderate" || status === "poor" ? (
          <div className="alert-banner fade-in">
            <div className="alert-icon">⚠️</div>
            <div className="alert-content">
              <div className="alert-title">{statusMessages[status].title}</div>
              <div className="alert-message">
                {statusMessages[status].message}
              </div>
            </div>
          </div>
        ) : null}

        {!showCheckIn && (
          <button
            className="checkin-button"
            onClick={() => setShowCheckIn(true)}
            style={{
              maxWidth: "300px",
              marginBottom: "2rem",
              background: "linear-gradient(135deg, #DC2626, #EF4444)",
              color: "#FFFFFF",
            }}
          >
            + Fazer Check-in Diário
          </button>
        )}

        {showCheckIn && (
          <div className="dashboard-section">
            <CheckInForm onSubmit={handleCheckInSubmit} />
          </div>
        )}

        <div className="dashboard-section">
          <WorkTimer />
        </div>

        <div className="dashboard-section">
          <h2 className="section-title">
            <span>📊</span> Métricas Principais
          </h2>
          <MetricsCards />
        </div>

        <div className="dashboard-section">
          <ProductivityChart />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "1.5rem",
          }}
        >
          <AISuggestions />
          <HistoryList />
        </div>

        <div className="dashboard-section">
          <EmployeesTable />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
