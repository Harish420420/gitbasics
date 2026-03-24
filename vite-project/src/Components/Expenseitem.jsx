import React from "react";

function ExpenseItem({ expense, deleteExpense }) {

  return (
    <li className="expense-item">

      <span>
        {expense.title} - ₹{expense.amount}
      </span>

      <button
        onClick={() => deleteExpense(expense.id)}
      >
        Delete
      </button>

    </li>
  );
}

export default ExpenseItem;