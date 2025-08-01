// RelevanceChart.jsx
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const RelevanceChart = ({ data }) => {
  const chartData = data
    .filter((d) => d.relevance && (d.topic || d.title))
    .slice(0, 5); // top 5 for clarity

  const labels = chartData.map((d) => d.topic || d.title.slice(0, 20));
  const values = chartData.map((d) => d.relevance);

  const pieData = {
    labels,
    datasets: [
      {
        label: "Relevance",
        data: values,
        backgroundColor: [
          "#22c55e", "#10b981", "#14b8a6", "#0ea5e9", "#6366f1"
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white/10 p-6 rounded-sm shadow">
      <h3 className="text-lg font-semibold mb-2 text-white">Relevance</h3>
      <Pie data={pieData} />
    </div>
  );
};

export default RelevanceChart;
