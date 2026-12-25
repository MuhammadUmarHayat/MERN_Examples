import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#2563eb', '#dc2626', '#16a34a', '#d97706', '#7c3aed', '#0891b2'];

export default function ChartsSection({ transactions }) {
  // 1. Group expenses by category for the Donut Chart
  const expenseMap = {};
  transactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + Number(t.amount);
    });

  const expensePieData = Object.keys(expenseMap).map((category) => ({
    name: category,
    value: expenseMap[category],
  }));

  // 2. Group both Income & Expense by category for the Bar Chart
  const categoryMap = {};
  transactions.forEach((t) => {
    if (!categoryMap[t.category]) {
      categoryMap[t.category] = { category: t.category, income: 0, expense: 0 };
    }
    categoryMap[t.category][t.type] += Number(t.amount);
  });

  const barChartData = Object.values(categoryMap);

  if (transactions.length === 0) return null;

  return (
    <div className="charts-grid">
      {/* Donut Chart: Expense Breakdown */}
      <div className="chart-card">
        <h3>Expense Breakdown by Category</h3>
        {expensePieData.length === 0 ? (
          <p className="empty-msg">No expense data to display.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={expensePieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={4}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {expensePieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `Rs. ${value.toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Bar Chart: Income vs Expense per Category */}
      <div className="chart-card">
        <h3>Category Comparison (Income vs. Expense)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barChartData} margin={{ top: 10, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip formatter={(value) => `Rs. ${value.toLocaleString()}`} />
            <Legend />
            <Bar dataKey="income" name="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill="#dc2626" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
