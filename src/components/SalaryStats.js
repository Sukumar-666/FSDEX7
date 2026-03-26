import React from 'react';

const SalaryStats = ({ stats }) => {
  return (
    <div className="analysis-section">
      <h2>Overall Payroll Summary</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Payroll</h3>
          <div className="value">₹{stats?.totalPayroll?.toLocaleString()}</div>
          <div className="sub">Monthly Salary Disbursement</div>
        </div>
        <div className="stat-card">
          <h3>Average Salary</h3>
          <div className="value">₹{stats?.averageSalary?.toLocaleString()}</div>
          <div className="sub">Per Employee</div>
        </div>
        <div className="stat-card">
          <h3>Total Employees</h3>
          <div className="value">{stats?.totalEmployees}</div>
          <div className="sub">Active Staff</div>
        </div>
      </div>
    </div>
  );
};

export default SalaryStats;