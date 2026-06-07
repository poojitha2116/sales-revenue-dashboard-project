import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ProductChart({ data }) {
  const productSales = {};

  data.forEach((row) => {
    const product = row.Product;
    const units = Number(row.UnitsSold);

    productSales[product] =
      (productSales[product] || 0) + units;
  });

  const chartData = {
    labels: Object.keys(productSales),
    datasets: [
  {
    label: "Units Sold",
    data: Object.values(productSales),
    backgroundColor: [
      "#4e73df",
      "#1cc88a",
      "#36b9cc",
      "#f6c23e",
      "#e74a3b",
      "#6f42c1",
    ],
    borderRadius: 10,
  },
],
  };

  return (
  <div className="card shadow p-3 h-100">
    <h4 className="text-center mb-3">
      Product Sales
    </h4>

    <div style={{ height: "350px" }}>
      <Bar
  data={chartData}
  options={{
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          font: {
            size: 14,
            animation: {
  duration: 2000,
},
          },
        },
      },
    },
  }}
/>
    </div>
  </div>
);
}

export default ProductChart;