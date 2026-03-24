import React, { useState, useEffect } from "react";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseList from "./Components/ExpenseList";
import Dashboard from "./Components/Dashboard";
import "./App.css";

function App() {

  // Load from localStorage safely
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error loading expenses:", error);
      return [];
    }
  });

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add expense (safe + functional update)
  const addExpense = (expense) => {
    if (!expense || !expense.amount || !expense.title) return;

    const newExpense = {
      ...expense,
      id: expense.id || Date.now() // ensure unique id
    };

    setExpenses(prevExpenses => [...prevExpenses, newExpense]);
  };

  // Delete expense (functional update)
  const deleteExpense = (id) => {
    setExpenses(prevExpenses =>
      prevExpenses.filter(exp => exp.id !== id)
    );
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <section>
        <ExpenseForm addExpense={addExpense} />
      </section>

      <section>
        <Dashboard expenses={expenses} />
      </section>

      <section>
        <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
         />
      </section>
    </div>
  );
}

export default App;