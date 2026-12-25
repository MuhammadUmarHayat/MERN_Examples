import React from 'react';

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-list">
      <h3>Transaction History</h3>
      {transactions.length === 0 ? (
        <p className="empty-msg">No records found for this user.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.title}</td>
                <td><span className="badge">{t.category}</span></td>
                <td className={t.type === 'income' ? 'text-green' : 'text-red'}>
                  {t.type.toUpperCase()}
                </td>
                <td className="fw-bold">
                  {t.type === 'income' ? '+' : '-'} Rs. {Number(t.amount).toLocaleString()}
                </td>
                <td>
                  <button className="btn-delete" onClick={() => onDelete(t.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
