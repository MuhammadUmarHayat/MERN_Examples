import React from 'react';

export default function Dashboard({ transactions }) {
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);

  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;

  return (
    <div className="dashboard-grid">
      <div className="card balance">
        <h3>Current Balance</h3>
        <p className="amount">Rs. {balance.toLocaleString()}</p>
        <small>Savings Rate: {savingsRate}%</small>
      </div>
      <div className="card income">
        <h3>Total Income</h3>
        <p className="amount">+ Rs. {totalIncome.toLocaleString()}</p>
      </div>
      <div className="card expense">
        <h3>Total Expense</h3>
        <p className="amount">- Rs. {totalExpense.toLocaleString()}</p>
      </div>
    </div>
  );
}
