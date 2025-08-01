// RadarChart.jsx
import { Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const RadarChart = ({ data }) => {
  const EXCLUDED_TOPICS = ["strategy", "administration", "worker"];

  const chartData = {
    labels: ['Intensity', 'Likelihood', 'Relevance'],
    datasets: data.slice(0, 3).map((item, index) => {
      const isExcluded = EXCLUDED_TOPICS.includes(item.topic?.toLowerCase());

      return {
        label: item.topic || `Data ${index + 1}`,
        data: [item.intensity, item.likelihood, item.relevance],
        fill: true,
        backgroundColor: isExcluded
          ? `rgba(${50 + index * 50}, 99, 132, 0.2)`
          : `rgba(255, 255, 255, 0.2)`,
        borderColor: isExcluded
          ? `rgba(${50 + index * 50}, 99, 132, 1)`
          : "white",
        pointBackgroundColor: isExcluded ? undefined : "white",
        borderWidth: 2,
      };
    }),
  };

  const options = {
    responsive: true,
    scales: {
      r: {
        ticks: { beginAtZero: true, color: "white" },
        pointLabels: { color: "white" },
        grid: { color: "rgba(255,255,255,0.2)" },
        angleLines: { color: "rgba(255,255,255,0.2)" },
      },
    },
    plugins: {
      legend: {
        labels: { color: "white" },
      },
    },
  };

  return (
    <div className="bg-white/10 p-6 rounded-sm shadow">
      <h3 className="text-lg font-semibold mb-2 text-white">Yearly Trends</h3>
      <Radar data={chartData} options={options} />
    </div>
  );
};

export default RadarChart;
