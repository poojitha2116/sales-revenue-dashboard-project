import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function PieChart({ data }) {
  const productRevenue = {};

  data.forEach((row) => {
    const product = row.Product;
    const revenue = Number(row.Revenue);

    productRevenue[product] =
      (productRevenue[product] || 0) + revenue;
  });

  const chartData = {
    labels: Object.keys(productRevenue),
    datasets: [
  {
    label: "Revenue",
    data: Object.values(productRevenue),
    backgroundColor: [
      "#4e73df",
      "#1cc88a",
      "#36b9cc",
      "#f6c23e",
      "#e74a3b",
      "#6f42c1",
      "#fd7e14",
      "#20c997",
    ],
  },
],
  };

  return (
  <div className="card shadow p-3 mt-4">
    <h4 className="text-center mb-3">
      Revenue Distribution
    </h4>

    <div
      style={{
        width: "100%",
        height: "350px",
        position: "relative",
      }}
    >
      <Pie
        data={chartData}
        options={{
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
  legend: {
  position: "bottom",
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

export default PieChart;