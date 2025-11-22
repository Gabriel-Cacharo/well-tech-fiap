// Dados mockados para o MVP

// Histórico de check-ins dos últimos 7 dias
export const mockCheckIns = [
  {
    id: "1",
    date: "2025-11-22",
    mood: 8,
    energy: 7,
    stress: 4,
    focus: 8,
    productivity: 9,
  },
  {
    id: "2",
    date: "2025-11-21",
    mood: 7,
    energy: 6,
    stress: 5,
    focus: 7,
    productivity: 7,
  },
  {
    id: "3",
    date: "2025-11-20",
    mood: 6,
    energy: 5,
    stress: 7,
    focus: 5,
    productivity: 6,
  },
  {
    id: "4",
    date: "2025-11-19",
    mood: 8,
    energy: 8,
    stress: 3,
    focus: 9,
    productivity: 8,
  },
  {
    id: "5",
    date: "2025-11-18",
    mood: 7,
    energy: 7,
    stress: 4,
    focus: 8,
    productivity: 7,
  },
  {
    id: "6",
    date: "2025-11-17",
    mood: 5,
    energy: 4,
    stress: 8,
    focus: 4,
    productivity: 5,
  },
  {
    id: "7",
    date: "2025-11-16",
    mood: 9,
    energy: 8,
    stress: 2,
    focus: 9,
    productivity: 9,
  },
];

// Sugestões da IA baseadas nos dados
export const mockAISuggestions = [
  {
    id: "1",
    type: "break",
    title: "Hora de uma pausa!",
    description:
      "Você está trabalhando há 2 horas. Que tal uma pausa de 10 minutos?",
    icon: "☕",
    priority: "high",
  },
  {
    id: "2",
    type: "exercise",
    title: "Exercício de respiração",
    description:
      "Seus níveis de estresse estão elevados. Tente 5 minutos de respiração profunda.",
    icon: "🧘",
    priority: "high",
  },
  {
    id: "3",
    type: "mindfulness",
    title: "Momento de mindfulness",
    description: "Pratique 3 minutos de atenção plena para melhorar seu foco.",
    icon: "🌟",
    priority: "medium",
  },
  {
    id: "4",
    type: "reminder",
    title: "Hidratação importante",
    description:
      "Lembre-se de beber água! Mantenha-se hidratado para melhor produtividade.",
    icon: "💧",
    priority: "low",
  },
];

// Métricas semanais para o gráfico
export const mockWeeklyMetrics = [
  { day: "Seg", productivity: 8, wellbeing: 7, stress: 4 },
  { day: "Ter", productivity: 7, wellbeing: 6, stress: 5 },
  { day: "Qua", productivity: 6, wellbeing: 5, stress: 7 },
  { day: "Qui", productivity: 8, wellbeing: 8, stress: 3 },
  { day: "Sex", productivity: 7, wellbeing: 7, stress: 4 },
  { day: "Sáb", productivity: 5, wellbeing: 4, stress: 8 },
  { day: "Dom", productivity: 9, wellbeing: 8, stress: 2 },
];

// Lista de funcionários mockados
export const mockEmployees = [
  {
    id: "1",
    name: "Maria Silva",
    role: "Desenvolvedora Frontend",
    department: "Tecnologia",
    avatar: "MS",
    mood: 8,
    energy: 7,
    stress: 4,
    focus: 8,
    productivity: 9,
    hoursWorked: 7.5,
    lastCheckIn: "2025-11-22 14:30",
    status: "excellent",
  },
  {
    id: "2",
    name: "João Santos",
    role: "Designer UX/UI",
    department: "Design",
    avatar: "JS",
    mood: 7,
    energy: 6,
    stress: 5,
    focus: 7,
    productivity: 7,
    hoursWorked: 6.0,
    lastCheckIn: "2025-11-22 13:15",
    status: "good",
  },
  {
    id: "3",
    name: "Ana Costa",
    role: "Gerente de Projetos",
    department: "Gestão",
    avatar: "AC",
    mood: 6,
    energy: 5,
    stress: 7,
    focus: 5,
    productivity: 6,
    hoursWorked: 8.5,
    lastCheckIn: "2025-11-22 15:00",
    status: "moderate",
  },
  {
    id: "4",
    name: "Pedro Oliveira",
    role: "Desenvolvedor Backend",
    department: "Tecnologia",
    avatar: "PO",
    mood: 9,
    energy: 8,
    stress: 2,
    focus: 9,
    productivity: 9,
    hoursWorked: 7.0,
    lastCheckIn: "2025-11-22 14:45",
    status: "excellent",
  },
  {
    id: "5",
    name: "Carla Mendes",
    role: "Analista de Dados",
    department: "Tecnologia",
    avatar: "CM",
    mood: 5,
    energy: 4,
    stress: 8,
    focus: 4,
    productivity: 5,
    hoursWorked: 9.0,
    lastCheckIn: "2025-11-22 12:30",
    status: "poor",
  },
  {
    id: "6",
    name: "Roberto Lima",
    role: "Especialista em Marketing",
    department: "Marketing",
    avatar: "RL",
    mood: 8,
    energy: 7,
    stress: 3,
    focus: 8,
    productivity: 8,
    hoursWorked: 6.5,
    lastCheckIn: "2025-11-22 14:00",
    status: "good",
  },
  {
    id: "7",
    name: "Juliana Ferreira",
    role: "Analista de RH",
    department: "Recursos Humanos",
    avatar: "JF",
    mood: 7,
    energy: 6,
    stress: 5,
    focus: 7,
    productivity: 7,
    hoursWorked: 7.0,
    lastCheckIn: "2025-11-22 13:45",
    status: "good",
  },
  {
    id: "8",
    name: "Lucas Rodrigues",
    role: "Desenvolvedor Full Stack",
    department: "Tecnologia",
    avatar: "LR",
    mood: 6,
    energy: 6,
    stress: 6,
    focus: 6,
    productivity: 6,
    hoursWorked: 8.0,
    lastCheckIn: "2025-11-22 14:20",
    status: "moderate",
  },
];

// Calcula a média de uma métrica específica
export const calculateAverage = (checkIns, metric) => {
  const sum = checkIns.reduce((acc, checkIn) => acc + checkIn[metric], 0);
  return Math.round((sum / checkIns.length) * 10) / 10;
};

// Calcula a tendência (comparação com média anterior)
export const calculateTrend = (checkIns, metric) => {
  const recentAvg = calculateAverage(checkIns.slice(0, 3), metric);
  const previousAvg = calculateAverage(checkIns.slice(3, 6), metric);
  return Math.round((recentAvg - previousAvg) * 10) / 10;
};

// Determina o status geral baseado nas métricas
export const getOverallStatus = (checkIns) => {
  const latestCheckIn = checkIns[0];
  if (!latestCheckIn) return "moderate";

  const average =
    (latestCheckIn.mood +
      latestCheckIn.energy +
      latestCheckIn.focus +
      latestCheckIn.productivity -
      latestCheckIn.stress) /
    5;

  if (average >= 8) return "excellent";
  if (average >= 6) return "good";
  if (average >= 4) return "moderate";
  return "poor";
};
