import React, { useState } from "react";
import * as XLSX from "xlsx";
import KPI from "./KPI";
import ProductChart from "./ProductChart";
import RevenueLineChart from "./RevenueLineChart";
import PieChart from "./PieChart";
import { saveAs } from "file-saver";
import AIInsights from "./AIInsights";
import PDFReport from "./PDFReport";

function FileUpload() {
  const [data, setData] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("All");
  const [darkMode, setDarkMode] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (evt) => {
      const workbook = XLSX.read(evt.target.result, {
        type: "binary",
      });

      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(
        worksheet,
        {
          raw: false,
        }
      );

      setData(jsonData);
    };

    reader.readAsBinaryString(file);
  };

  const products = [
    "All",
    ...new Set(data.map((row) => row.Product)),
  ];

  const filteredData =
    selectedProduct === "All"
      ? data
      : data.filter(
          (row) => row.Product === selectedProduct
        );

  const totalSales = filteredData.reduce(
    (sum, row) =>
      sum + Number(row.UnitsSold || 0),
    0
  );

  const totalRevenue = filteredData.reduce(
    (sum, row) =>
      sum + Number(row.Revenue || 0),
    0
  );

  const totalOrders = filteredData.length;

  const avgRevenue =
    totalOrders > 0
      ? (
          totalRevenue / totalOrders
        ).toFixed(2)
      : 0;


// Business Insights
const bestProduct =
  Object.entries(
    filteredData.reduce((acc, row) => {
      acc[row.Product] =
        (acc[row.Product] || 0) +
        Number(row.UnitsSold);

      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1])[0];

const highestRevenueProduct =
  Object.entries(
    filteredData.reduce((acc, row) => {
      acc[row.Product] =
        (acc[row.Product] || 0) +
        Number(row.Revenue);

      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1])[0];



      const exportToExcel = () => {
  const worksheet = XLSX.utils.json_to_sheet(filteredData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Sales Data"
  );

  XLSX.writeFile(
    workbook,
    "Sales_Report.xlsx"
  );
};

const exportToCSV = () => {
  const worksheet = XLSX.utils.json_to_sheet(filteredData);

  const csv =
    XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  saveAs(blob, "Sales_Report.csv");
};
  return (
    <div
      className="container-fluid"
      style={{
  width: "100%",
  background: darkMode
    ? "#121212"
    : "linear-gradient(to right,#eef2f3,#dfe9f3)",
  color: darkMode ? "white" : "black",
  minHeight: "100vh",
  maxWidth: "100%",
  padding: "20px",
}}
    >
      {/* Header */}
      <div
        className="text-center text-white p-4 mb-4 rounded shadow"
        style={{
          background:
            "linear-gradient(90deg,#667eea,#764ba2)",
        }}
      >
        <h1>📊 Sales & Revenue Dashboard</h1>
        <p>
          Analyze Sales, Revenue and Products
        </p>
      </div>
      <div className="text-end mb-3">
  <button
    className="btn btn-dark"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
  </button>
</div>

      {/* Upload */}
      <div className="card shadow p-3 mb-4">
        <h5>Upload Excel File</h5>

        <input
          className="form-control"
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFileUpload}
        />
      </div>

      {/* Product Filter */}
      {data.length > 0 && (
        <div className="card shadow p-3 mb-4">
          <h5>Select Product</h5>

          <select
            className="form-select"
            value={selectedProduct}
            onChange={(e) =>
              setSelectedProduct(
                e.target.value
              )
            }
          >
            {products.map((product) => (
              <option
                key={product}
                value={product}
              >
                {product}
              </option>
            ))}
          </select>
        </div>
      )}

      {filteredData.length > 0 && (
  <div className="mb-4">
    <button
      className="btn btn-success me-2"
      onClick={exportToExcel}
    >
      Export Excel
    </button>

    <button
      className="btn btn-primary me-2"
      onClick={exportToCSV}
    >
      Export CSV
    </button>

    <PDFReport data={filteredData} />
  </div>
)}

      {/* KPI Cards */}
      {filteredData.length > 0 && (
        <div 
        className="row g-3 mb-4"
         style={{
      backgroundColor: darkMode ? "#1e1e1e" : "white",
      color: darkMode ? "white" : "black",
    }}
        >
          <div className="col-lg-3 col-md-6">
            <KPI
              title="Total Sales"
              value={totalSales}
              darkMode={darkMode}
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <KPI
              title="Total Revenue"
              value={`₹${totalRevenue}`}
              darkMode={darkMode}
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <KPI
              title="Total Orders"
              value={totalOrders}
              darkMode={darkMode}
            />
          </div>

          <div className="col-lg-3 col-md-6">
            <KPI
              title="Avg Revenue"
              value={`₹${avgRevenue}`}
            />
          </div>
        </div>
      )}
      {filteredData.length > 0 && (
  <AIInsights data={filteredData} />
)}

{filteredData.length > 0 && (
  <div className="card shadow p-4 mb-4">
    <h3 className="mb-3">
      📈 Business Insights
    </h3>

    <ul className="list-group">
      <li className="list-group-item">
        🏆 Best Selling Product:
        <strong>
          {" "}
          {bestProduct?.[0]}
        </strong>
      </li>

      <li className="list-group-item">
        💰 Highest Revenue Product:
        <strong>
          {" "}
          {highestRevenueProduct?.[0]}
        </strong>
      </li>

      <li className="list-group-item">
        📦 Total Units Sold:
        <strong>
          {" "}
          {totalSales}
        </strong>
      </li>

      <li className="list-group-item">
        💵 Total Revenue:
        <strong>
          {" "}
          ₹{totalRevenue}
        </strong>
      </li>

      <li className="list-group-item">
        📊 Average Revenue Per Order:
        <strong>
          {" "}
          ₹{avgRevenue}
        </strong>
      </li>
    </ul>
  </div>
)}
      {/* Charts */}
      {filteredData.length > 0 && (
        <div className="row">
          <div className="col-lg-6 mb-4">
            <ProductChart
              data={filteredData}
            />
          </div>

          <div className="col-lg-6 mb-4">
            <RevenueLineChart
              data={filteredData}
            />
          </div>
        </div>
      )}

      {filteredData.length > 0 && (
        <div className="row">
          <div className="col-12 mb-4">
            <PieChart
              data={filteredData}
            />
          </div>
        </div>
      )}

      {/* Data Table */}
      {filteredData.length > 0 && (
        <div className="card shadow p-3">
          <h4 className="mb-3">
            Excel Data
          </h4>

          <div className="table-responsive">
            <table className="table table-striped table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  {Object.keys(
                    filteredData[0]
                  ).map((key) => (
                    <th key={key}>{key}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredData.map(
                  (row, index) => (
                    <tr key={index}>
                      {Object.values(
                        row
                      ).map((value, i) => (
                        <td key={i}>
                          {value}
                        </td>
                      ))}
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default FileUpload;