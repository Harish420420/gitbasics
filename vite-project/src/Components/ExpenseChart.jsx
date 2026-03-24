import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ expenses }) {

  const data = {
    labels: expenses.map(exp => exp.title),
    datasets: [
      {
        label: "Expenses",
        data: expenses.map(exp => exp.amount),
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#4caf50",
          "#9966ff"
        ]
      }
    ]
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <Pie data={data} />
    </div>
  );
}

export default ExpenseChart;