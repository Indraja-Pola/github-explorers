import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function LanguageChart({ repos }) {
  const languageCount = {};

  repos.forEach((repo) => {
    const lang = repo.language || "Unknown";
    languageCount[lang] = (languageCount[lang] || 0) + 1;
  });

  const data = {
    labels: Object.keys(languageCount),
    datasets: [
      {
        data: Object.values(languageCount),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4CAF50",
          "#9C27B0",
          "#FF9800",
          "#00BCD4",
        ],
      },
    ],
  };

  return (
    <div className="card" >
      <h2 style={{ marginBottom: "10px" ,color:"black"}}>Language Usage</h2>
      <Pie data={data} />
    </div>
  );
}
