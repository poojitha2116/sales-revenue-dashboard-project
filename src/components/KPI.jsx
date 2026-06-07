function KPI({ title, value }) {
   const colors = {
    "Total Sales": "#4e73df",
    "Total Revenue": "#1cc88a",
    "Total Orders": "#36b9cc",
    "Avg Revenue": "#f6c23e",
  };
  return (
    <div
      className="card shadow border-0 flex-fill"
      style={{
        minWidth: "220px",
        borderRadius: "15px",
        background:
          "linear-gradient(135deg,#667eea,#764ba2)",
        color: "white",
      }}
    >
      <div className="card-body text-center">
        <h5>{title}</h5>

        <h2
          style={{
            fontWeight: "bold",
          }}
        >
          {value}
        </h2>
      </div>
    </div>
  );
}

export default KPI;