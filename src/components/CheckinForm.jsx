import { useState } from "react";
import "../styles/dashboard.css";

const CheckInForm = ({ onSubmit }) => {
  const [values, setValues] = useState({
    mood: 5,
    energy: 5,
    stress: 5,
    focus: 5,
    productivity: 5,
  });

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  const questions = [
    {
      field: "mood",
      label: "Como está seu humor hoje?",
      min: "Muito baixo",
      max: "Excelente",
    },
    {
      field: "energy",
      label: "Qual seu nível de energia?",
      min: "Esgotado",
      max: "Energizado",
    },
    {
      field: "stress",
      label: "Qual seu nível de estresse?",
      min: "Relaxado",
      max: "Muito estressado",
    },
    {
      field: "focus",
      label: "Como está sua capacidade de foco?",
      min: "Disperso",
      max: "Focado",
    },
    {
      field: "productivity",
      label: "Como avalia sua produtividade?",
      min: "Baixa",
      max: "Alta",
    },
  ];

  return (
    <form className="checkin-form fade-in" onSubmit={handleSubmit}>
      <h2 className="section-title">
        <span>📝</span> Check-in Diário
      </h2>

      {questions.map(({ field, label, min, max }) => (
        <div key={field} className="checkin-question">
          <label className="checkin-label">{label}</label>
          <div className="checkin-slider-container">
            <input
              type="range"
              min="1"
              max="10"
              value={values[field]}
              onChange={(e) => handleChange(field, parseInt(e.target.value))}
              className="checkin-slider"
            />
            <span className="checkin-value">{values[field]}</span>
          </div>
          <div className="checkin-labels">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        </div>
      ))}

      <button
        type="submit"
        className="checkin-button"
        style={{
          background: "linear-gradient(135deg, #DC2626, #EF4444)",
          color: "#FFFFFF",
        }}
      >
        Enviar Check-in
      </button>
    </form>
  );
};

export default CheckInForm;
