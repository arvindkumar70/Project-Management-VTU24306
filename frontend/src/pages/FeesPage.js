import React, { useState } from 'react';
import '../styles/College.css';

const FeesPage = () => {
  const [feeBreakdown] = useState({
    tuitionFee: 50000,
    labFee: 10000,
    registrationFee: 5000,
    miscFee: 2000,
    totalFee: 67000
  });

  const [payments] = useState([
    {
      id: 1,
      semester: 4,
      dueDate: '2024-09-30',
      totalAmount: 67000,
      paidAmount: 67000,
      balance: 0,
      status: 'PAID',
      paymentDate: '2024-09-20'
    },
    {
      id: 2,
      semester: 5,
      dueDate: '2025-02-28',
      totalAmount: 67000,
      paidAmount: 0,
      balance: 67000,
      status: 'PENDING',
      paymentDate: null
    }
  ]);

  return (
    <div className="college-page">
      <div className="page-header">
        <h1>💰 Fee Management</h1>
        <p>View and manage your fees</p>
      </div>

      <div className="fee-breakdown-container">
        <h2>Current Semester Fee Breakdown</h2>
        <div className="fee-breakdown">
          <div className="fee-item">
            <span>Tuition Fee</span>
            <span>₹{feeBreakdown.tuitionFee.toLocaleString()}</span>
          </div>
          <div className="fee-item">
            <span>Lab Fee</span>
            <span>₹{feeBreakdown.labFee.toLocaleString()}</span>
          </div>
          <div className="fee-item">
            <span>Registration Fee</span>
            <span>₹{feeBreakdown.registrationFee.toLocaleString()}</span>
          </div>
          <div className="fee-item">
            <span>Miscellaneous Fee</span>
            <span>₹{feeBreakdown.miscFee.toLocaleString()}</span>
          </div>
          <div className="fee-item total">
            <span>Total Fee</span>
            <span>₹{feeBreakdown.totalFee.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="payments-history">
        <h2>Payment History</h2>
        <div className="payments-table-container">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Semester</th>
                <th>Due Date</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map(payment => (
                <tr key={payment.id}>
                  <td><strong>{payment.semester}</strong></td>
                  <td>{new Date(payment.dueDate).toLocaleDateString()}</td>
                  <td>₹{payment.totalAmount.toLocaleString()}</td>
                  <td>₹{payment.paidAmount.toLocaleString()}</td>
                  <td>₹{payment.balance.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge status-${payment.status.toLowerCase()}`}>
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="payment-actions">
        <button className="btn btn-primary">💳 Make Payment</button>
        <button className="btn btn-secondary">📄 Download Receipt</button>
      </div>
    </div>
  );
};

export default FeesPage;
