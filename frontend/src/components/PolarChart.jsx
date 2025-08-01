import { PolarArea } from "react-chartjs-2";
import { Chart as ChartJS, RadialLinearScale, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

const PolarChart = ({ data }) => {
  const regionCount = {};
  data.forEach(item => {
    const region = item.region || "Unknown";
    regionCount[region] = (regionCount[region] || 0) + 1;
  });

  const chartData = {
    labels: Object.keys(regionCount),
    datasets: [
      {
        label: "Region Count",
        data: Object.values(regionCount),
        backgroundColor: [
          "#3b82f6", "#f97316", "#16a34a", "#8b5cf6", "#facc15", "#ec4899"
        ],
        borderWidth: 1
      }
    ]
  };

  return (
    <div className="bg-gray-900 p-3 rounded-xl shadow h-[300px]">
      <h2 className="text-white text-md mb-2">Region-wise Analysis</h2>
      <PolarArea data={chartData} />
    </div>
  );
};

export default PolarChart;
