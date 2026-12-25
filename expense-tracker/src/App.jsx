import React, { useState, useEffect } from 'react';
import initialUsersData from './data/usersData.json';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import './App.css';
// Add this import at the top of App.jsx
import ChartsSection from './components/ChartsSection';

// Inside your return block, place it under Dashboard:


export default function App() {
  // Load from localStorage if available, otherwise fall back to usersData.json
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('finance_app_users');
    return saved ? JSON.parse(saved) : initialUsersData;
  });

  const [selectedUserId, setSelectedUserId] = useState(users[0]?.id || '');

  // Save changes automatically
  useEffect(() => {
    localStorage.setItem('finance_app_users', JSON.stringify(users));
  }, [users]);

  const currentUser = users.find((u) => u.id === selectedUserId);

  // Add transaction to active user
  const handleAddTransaction = (newTx) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === selectedUserId
          ? { ...user, transactions: [newTx, ...user.transactions] }
          : user
      )
    );
  };

  // Delete transaction from active user
  const handleDeleteTransaction = (txId) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === selectedUserId
          ? { ...user, transactions: user.transactions.filter((t) => t.id !== txId) }
          : user
      )
    );
  };

  // Export updated state back into a downloadable JSON file
  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(users, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'usersData.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="container">
      <header className="app-header">
        <h1>Personal Finance Manager</h1>
        <div className="controls">
          <label>Select User: </label>
          <select
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
          <button className="btn-export" onClick={handleExportJSON}>
            Download JSON
          </button>
        </div>
      </header>

     {currentUser && (
  <>
    <Dashboard transactions={currentUser.transactions} />
    <ChartsSection transactions={currentUser.transactions} />
    <TransactionForm onAdd={handleAddTransaction} />
    <TransactionList
      transactions={currentUser.transactions}
      onDelete={handleDeleteTransaction}
    />
  </>
)}
    </div>
  );
}
