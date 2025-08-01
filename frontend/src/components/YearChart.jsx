import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend);

const YearChart = ({ data }) => {
  const yearCount = {};

  data.forEach((d) => {
    const year = d.start_year || d.end_year;
    if (year) {
      yearCount[year] = (yearCount[year] || 0) + 1;
    }
  });

  const sortedYears = Object.keys(yearCount)
    .map(Number)
    .sort((a, b) => a - b);

  const chartData = {
    labels: sortedYears,
    datasets: [
      {
        label: "Mentions per Year",
        data: sortedYears.map((y) => yearCount[y]),
        borderColor: "#22c55e",
        backgroundColor: "#22c55e55",
        fill: true,
        tension: 0.4, // smooth wave
        pointRadius: 3,
        pointBackgroundColor: "#22c55e",
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        ticks: { color: "#fff" },
        grid: { color: "#334155" },
      },
      y: {
        ticks: { color: "#fff" },
        grid: { color: "#334155" },
      },
    },
    plugins: {
      legend: {
        labels: { color: "#fff" },
      },
    },
  };

  return (
    <div className="bg-white/10 p-6 rounded-sm shadow">
      <h3 className="text-lg font-semibold mb-2 text-white">Yearly Trends</h3>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default YearChart;
