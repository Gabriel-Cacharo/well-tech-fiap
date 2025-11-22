import { useState, useEffect, useRef } from "react";
import "../styles/dashboard.css";

const WorkTimer = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [sessions, setSessions] = useState([]);
  const [currentSessionStart, setCurrentSessionStart] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes}min`;
  };

  const handleStart = () => {
    setIsRunning(true);
    setCurrentSessionStart(new Date());
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleStop = () => {
    if (currentSessionStart && elapsedTime > 0) {
      const newSession = {
        id: Date.now().toString(),
        startTime: currentSessionStart,
        endTime: new Date(),
        duration: elapsedTime,
      };
      setSessions((prev) => [newSession, ...prev]);
    }
    setIsRunning(false);
    setElapsedTime(0);
    setCurrentSessionStart(null);
  };

  const getTodayTotal = () => {
    const today = new Date().toDateString();
    return (
      sessions
        .filter((session) => session.startTime.toDateString() === today)
        .reduce((total, session) => total + session.duration, 0) +
      (isRunning ? elapsedTime : 0)
    );
  };

  const getSessionTime = (session) => {
    const start = session.startTime.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const end = session.endTime?.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
    return `${start} - ${end}`;
  };

  return (
    <div className="work-timer-container fade-in">
      <div className="timer-main-card">
        <h3 className="section-title">
          <span>⏱️</span> Monitoramento de Tempo
        </h3>

        <div className="timer-display">
          <div className="timer-value">{formatTime(elapsedTime)}</div>
          <div className="timer-label">
            {isRunning ? "Trabalhando..." : "Pausado"}
          </div>
        </div>

        <div className="timer-controls">
          {!isRunning && elapsedTime === 0 && (
            <button
              className="timer-button start"
              onClick={handleStart}
              style={{
                background: "linear-gradient(135deg, #DC2626, #EF4444)",
                color: "#FFFFFF",
              }}
            >
              ▶️ Iniciar Trabalho
            </button>
          )}

          {isRunning && (
            <button
              className="timer-button pause"
              onClick={handlePause}
              style={{
                background: "linear-gradient(135deg, #F59E0B, #D97706)",
                color: "#FFFFFF",
              }}
            >
              ⏸️ Pausar
            </button>
          )}

          {!isRunning && elapsedTime > 0 && (
            <>
              <button
                className="timer-button resume"
                onClick={handleStart}
                style={{
                  background: "linear-gradient(135deg, #DC2626, #EF4444)",
                  color: "#FFFFFF",
                }}
              >
                ▶️ Retomar
              </button>
              <button
                className="timer-button stop"
                onClick={handleStop}
                style={{
                  background: "#E5E7EB",
                  color: "#374151",
                  border: "1px solid #D1D5DB",
                }}
              >
                ⏹️ Finalizar
              </button>
            </>
          )}
        </div>

        <div className="timer-stats">
          <div className="timer-stat-card">
            <div className="timer-stat-icon">📊</div>
            <div className="timer-stat-content">
              <div className="timer-stat-label">Total Hoje</div>
              <div className="timer-stat-value">
                {formatTime(getTodayTotal())}
              </div>
            </div>
          </div>
          <div className="timer-stat-card">
            <div className="timer-stat-icon">🎯</div>
            <div className="timer-stat-content">
              <div className="timer-stat-label">Meta Diária</div>
              <div className="timer-stat-value">8h 00min</div>
            </div>
          </div>
        </div>
      </div>

      {sessions.length > 0 && (
        <div className="timer-history-card">
          <h4 className="timer-history-title">
            <span>📋</span> Sessões de Hoje
          </h4>
          <div className="timer-sessions-list">
            {sessions.slice(0, 5).map((session, index) => (
              <div
                key={session.id}
                className="timer-session-item"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="timer-session-time">
                  {getSessionTime(session)}
                </div>
                <div className="timer-session-duration">
                  {formatDuration(session.duration)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkTimer;
