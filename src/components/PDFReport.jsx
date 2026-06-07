import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function PDFReport({ data }) {
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("Excel Analytics Report", 20, 20);

    doc.setFontSize(12);
    doc.text(
      `Generated: ${new Date().toLocaleString()}`,
      20,
      30
    );

    const tableColumn = Object.keys(data[0]);

    const tableRows = data.map((row) =>
      Object.values(row)
    );

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
    });

    doc.save("Analytics_Report.pdf");
  };

  return (
    <button
      className="btn btn-danger"
      onClick={generatePDF}
    >
      📄 Download PDF Report
    </button>
  );
}

export default PDFReport;