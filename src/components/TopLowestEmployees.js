import React, { useState, useEffect } from 'react';
import { fetchHighestLowestPaid, fetchTotalSalaryPerEmployee } from '../api';

const TopLowestEmployees = () => {
  const [topLowest, setTopLowest] = useState({ highest: null, lowest: null });
  const [allEmployees, setAllEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [topLowestRes, allEmpRes] = await Promise.all([
        fetchHighestLowestPaid(),
        fetchTotalSalaryPerEmployee()
      ]);
      setTopLowest(topLowestRes.data);
      setAllEmployees(allEmpRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load employee data');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading employee data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <div className="analysis-section">
        <h2>Highest & Lowest Paid Employees</h2>
        <div className="stats-grid">
          {topLowest.highest && (
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #11998e, #38ef7d)' }}>
              <h3>🏆 Highest Paid Employee</h3>
              <div className="value">{topLowest.highest.name}</div>
              <div className="sub">{topLowest.highest.department} • ₹{topLowest.highest.net_salary.toLocaleString()}</div>
            </div>
          )}
          {topLowest.lowest && (
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #eb3349, #f45c43)' }}>
              <h3>⚠️ Lowest Paid Employee</h3>
              <div className="value">{topLowest.lowest.name}</div>
              <div className="sub">{topLowest.lowest.department} • ₹{topLowest.lowest.net_salary.toLocaleString()}</div>
            </div>
          )}
        </div>
      </div>

      <div className="analysis-section">
        <h2>All Employees - Salary Details</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Basic Salary (₹)</th>
                <th>HRA (₹)</th>
                <th>Allowances (₹)</th>
                <th>Net Salary (₹)</th>
              </tr>
            </thead>
            <tbody>
              {allEmployees.map((emp) => (
                <tr key={emp.emp_id}>
                  <td>{emp.emp_id}</td>
                  <td><strong>{emp.name}</strong></td>
                  <td>{emp.department}</td>
                  <td>₹{emp.basic_salary.toLocaleString()}</td>
                  <td>₹{emp.hra.toLocaleString()}</td>
                  <td>₹{emp.allowances.toLocaleString()}</td>
                  <td style={{ fontWeight: 'bold', color: '#667eea' }}>
                    ₹{(emp.basic_salary + emp.hra + emp.allowances).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default TopLowestEmployees;