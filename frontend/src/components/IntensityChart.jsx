import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

// Register necessary chart.js modules
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const IntensityChart = ({ data }) => {
  // Use only records that have intensity and topic/title
  const chartData = data
    .filter(item => item.intensity && (item.topic || item.title))
    .slice(0, 10); // limit to 10 for display

  const labels = chartData.map((d) => d.topic || d.title?.slice(0, 30) || "Unknown");
  const intensityValues = chartData.map((d) => d.intensity);

  const barData = {
    labels,
    datasets: [
      {
        label: "Intensity",
        data: intensityValues,
        backgroundColor: "rgba(59, 130, 246, 0.7)", // Tailwind blue-500 with opacity
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: "#fff",
        },
        grid: {
          color: "#334155", // Tailwind slate-700
        },
      },
      x: {
        ticks: {
          color: "#fff",
          maxRotation: 45,
          minRotation: 45,
        },
        grid: {
          color: "#334155",
        },
      },
    },
  };

  return (
    <div className="bg-white/10 p-6 rounded-sm shadow ">
      <h3 className="text-lg font-semibold mb-2 text-white">Intensity</h3>
      <Bar data={barData} options={options} />
    </div>
  );
};

export default IntensityChart;
