function AIInsights({ data }) {
  if (!data.length) return null;

  let totalRevenue = 0;
  let totalSales = 0;

  const productRevenue = {};
  const productSales = {};

  data.forEach((row) => {
    const revenue = Number(row.Revenue || 0);
    const sales = Number(row.UnitsSold || 0);
    const product = row.Product;

    totalRevenue += revenue;
    totalSales += sales;

    productRevenue[product] =
      (productRevenue[product] || 0) + revenue;

    productSales[product] =
      (productSales[product] || 0) + sales;
  });

  const bestSellingProduct =
    Object.keys(productSales).reduce((a, b) =>
      productSales[a] > productSales[b] ? a : b
    );

  const highestRevenueProduct =
    Object.keys(productRevenue).reduce((a, b) =>
      productRevenue[a] > productRevenue[b] ? a : b
    );

  return (
    <div className="card shadow p-4 mb-4">
      <h3>🤖 AI Insights</h3>

      <ul>
        <li>
          Best Selling Product:
          <strong> {bestSellingProduct}</strong>
        </li>

        <li>
          Highest Revenue Product:
          <strong> {highestRevenueProduct}</strong>
        </li>

        <li>
          Total Revenue:
          <strong> ₹{totalRevenue}</strong>
        </li>

        <li>
          Total Units Sold:
          <strong> {totalSales}</strong>
        </li>
      </ul>
    </div>
  );
}

export default AIInsights;