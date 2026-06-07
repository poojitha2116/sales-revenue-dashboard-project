import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function RevenueLineChart({ data }) {
  const chartData = {
    labels: data.map((row) => row.Date),
    datasets: [
  {
    label: "Revenue",
    data: data.map((row) => Number(row.Revenue)),
    borderColor: "#4e73df",
    backgroundColor: "#4e73df",
    tension: 0.4,
    fill: true,
  },
],
  };

  return (
    <div className="card shadow p-3 h-100">
      <h4 className="text-center mb-3">
        Revenue Trend
      </h4>

      <div
        style={{
          width: "100%",
          height: "350px",
          position: "relative",
        }}
      >
        <Line
          data={chartData}
          options={{
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "top",
      animation: {
  duration: 2000,
},
    },
  },
}}
        />
      </div>
    </div>
  );
}

export default RevenueLineChart;