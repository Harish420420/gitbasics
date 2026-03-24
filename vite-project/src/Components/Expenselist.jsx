import React from "react";

function ExpenseList({ expenses, deleteExpense }) {

  return (
    <table border="1" width="100%" style={{ marginTop: "20px" }}>

      <thead>
        <tr>
          <th>#</th>
          <th>Expense Name</th>
          <th>Amount (₹)</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {expenses.length === 0 ? (
          <tr>
            <td colSpan="4">No expenses added</td>
          </tr>
        ) : (
          expenses.map((expense, index) => (
            <tr key={expense.id}>
              <td>{index + 1}</td>
              <td>{expense.title}</td>
              <td>₹{expense.amount}</td>
              <td>
                <button onClick={() => deleteExpense(expense.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>

    </table>
  );
}

export default ExpenseList;