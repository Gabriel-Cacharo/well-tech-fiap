import "../styles/dashboard.css";
import { mockEmployees } from "../data/mock";

const EmployeesTable = () => {
  const getStatusColor = (status) => {
    const colors = {
      excellent: "#10B981",
      good: "#3B82F6",
      moderate: "#F59E0B",
      poor: "#DC2626",
    };
    return colors[status];
  };

  const getStatusLabel = (status) => {
    const labels = {
      excellent: "Excelente",
      good: "Bom",
      moderate: "Moderado",
      poor: "Atenção",
    };
    return labels[status];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="employees-table-container fade-in">
      <div className="employees-table-header">
        <h3 className="section-title">
          <span>👥</span> Funcionários
        </h3>
        <div className="employees-stats">
          <div className="employees-stat">
            <span className="employees-stat-value">{mockEmployees.length}</span>
            <span className="employees-stat-label">Total</span>
          </div>
          <div className="employees-stat">
            <span className="employees-stat-value">
              {
                mockEmployees.filter(
                  (e) => e.status === "excellent" || e.status === "good"
                ).length
              }
            </span>
            <span className="employees-stat-label">Saudáveis</span>
          </div>
          <div className="employees-stat">
            <span className="employees-stat-value" style={{ color: "#DC2626" }}>
              {mockEmployees.filter((e) => e.status === "poor").length}
            </span>
            <span className="employees-stat-label">Requerem Atenção</span>
          </div>
        </div>
      </div>

      <div className="employees-table-wrapper">
        <table className="employees-table">
          <thead>
            <tr>
              <th>Funcionário</th>
              <th>Departamento</th>
              <th>Status</th>
              <th>😊 Humor</th>
              <th>⚡ Energia</th>
              <th>😰 Estresse</th>
              <th>🎯 Foco</th>
              <th>📈 Produtividade</th>
              <th>⏱️ Horas</th>
              <th>Último Check-in</th>
            </tr>
          </thead>
          <tbody>
            {mockEmployees.map((employee, index) => (
              <tr
                key={employee.id}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <td>
                  <div className="employee-info">
                    <div className="employee-avatar">{employee.avatar}</div>
                    <div className="employee-details">
                      <div className="employee-name">{employee.name}</div>
                      <div className="employee-role">{employee.role}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="employee-department">
                    {employee.department}
                  </span>
                </td>
                <td>
                  <span
                    className="employee-status-badge"
                    style={{
                      background: `${getStatusColor(employee.status)}20`,
                      color: getStatusColor(employee.status),
                      border: `1px solid ${getStatusColor(employee.status)}`,
                    }}
                  >
                    {getStatusLabel(employee.status)}
                  </span>
                </td>
                <td>
                  <span
                    className="metric-value"
                    style={{
                      color:
                        employee.mood >= 7
                          ? "#10B981"
                          : employee.mood >= 5
                          ? "#F59E0B"
                          : "#DC2626",
                    }}
                  >
                    {employee.mood}
                  </span>
                </td>
                <td>
                  <span
                    className="metric-value"
                    style={{
                      color:
                        employee.energy >= 7
                          ? "#10B981"
                          : employee.energy >= 5
                          ? "#F59E0B"
                          : "#DC2626",
                    }}
                  >
                    {employee.energy}
                  </span>
                </td>
                <td>
                  <span
                    className="metric-value"
                    style={{
                      color:
                        employee.stress <= 4
                          ? "#10B981"
                          : employee.stress <= 6
                          ? "#F59E0B"
                          : "#DC2626",
                    }}
                  >
                    {employee.stress}
                  </span>
                </td>
                <td>
                  <span
                    className="metric-value"
                    style={{
                      color:
                        employee.focus >= 7
                          ? "#10B981"
                          : employee.focus >= 5
                          ? "#F59E0B"
                          : "#DC2626",
                    }}
                  >
                    {employee.focus}
                  </span>
                </td>
                <td>
                  <span
                    className="metric-value"
                    style={{
                      color:
                        employee.productivity >= 7
                          ? "#10B981"
                          : employee.productivity >= 5
                          ? "#F59E0B"
                          : "#DC2626",
                    }}
                  >
                    {employee.productivity}
                  </span>
                </td>
                <td>
                  <span className="hours-worked">
                    {employee.hoursWorked.toFixed(1)}h
                  </span>
                </td>
                <td>
                  <span className="last-checkin">
                    {formatDate(employee.lastCheckIn)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeesTable;
