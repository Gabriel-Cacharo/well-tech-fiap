import "../styles/dashboard.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { mockWeeklyMetrics } from "../data/mock";

const ProductivityChart = () => {
  return (
    <div className="chart-container fade-in">
      <h3 className="chart-title">Visão Semanal</h3>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={mockWeeklyMetrics}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="day" stroke="#6B7280" />
          <YAxis domain={[0, 10]} stroke="#6B7280" />
          <Tooltip
            contentStyle={{
              background: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="productivity"
            stroke="#8B5CF6"
            strokeWidth={3}
            name="Produtividade"
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone"
            dataKey="wellbeing"
            stroke="#10B981"
            strokeWidth={3}
            name="Bem-estar"
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
          <Line
            type="monotone"
            dataKey="stress"
            stroke="#DC2626"
            strokeWidth={3}
            name="Estresse"
            dot={{ r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductivityChart;
