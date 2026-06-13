import React from "react";

const categoryColors = {
  Food: "#f59e0b",
  Travel: "#3b82f6",
  Shopping: "#ec4899",
  Bills: "#ef4444",
  Entertainment: "#8b5cf6",
  Other: "#6b7280",
};

function ExpenseItem({ expense, onDelete }) {
  return (
    <li className="expense-item">
      <span
        className="category-dot"
        style={{ backgroundColor: categoryColors[expense.category] || "#6b7280" }}
      ></span>

      <div className="expense-details">
        <p className="expense-title">{expense.title}</p>
        <p className="expense-meta">
          {expense.category} • {expense.date}
        </p>
      </div>

      <div className="expense-amount">₹{expense.amount.toFixed(2)}</div>

      <button className="btn-delete" onClick={() => onDelete(expense.id)}>
        ✕
      </button>
    </li>
  );
}

export default ExpenseItem;
