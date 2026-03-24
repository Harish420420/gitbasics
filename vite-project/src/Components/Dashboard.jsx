import React from "react";
import ExpenseChart from "./ExpenseChart";

function Dashboard({ expenses }) {

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div>
      <h2>Dashboard</h2>
      <h3>Total Expenses: ₹{total}</h3>

      <ExpenseChart expenses={expenses} />
    </div>
  );
}

export default Dashboard;