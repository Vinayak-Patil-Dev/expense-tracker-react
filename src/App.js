import React, { useState, useMemo } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Groceries", amount: 1200, category: "Food", date: "01/06/2026" },
    { id: 2, title: "Bus Pass", amount: 600, category: "Travel", date: "03/06/2026" },
    { id: 3, title: "Electricity Bill", amount: 1500, category: "Bills", date: "05/06/2026" },
  ]);

  const [filter, setFilter] = useState("All");

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const filteredExpenses = useMemo(() => {
    if (filter === "All") return expenses;
    return expenses.filter((exp) => exp.category === filter);
  }, [expenses, filter]);

  const total = useMemo(
    () => filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0),
    [filteredExpenses]
  );

  const categories = ["All", "Food", "Travel", "Shopping", "Bills", "Entertainment", "Other"];

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your daily spending and stay on budget</p>
      </header>

      <main className="app-main">
        <ExpenseForm onAddExpense={addExpense} />

        <section className="summary-card">
          <div>
            <h3>Total Spent</h3>
            <p className="total-amount">₹{total.toFixed(2)}</p>
          </div>

          <div className="filter-row">
            <label htmlFor="filter">Filter by category</label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </section>

        <section>
          <h2>Recent Expenses</h2>
          <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
        </section>
      </main>

      <footer className="app-footer">
        <p>Built with React • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
