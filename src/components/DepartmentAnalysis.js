import React, { useState, useEffect } from 'react';
import { fetchDepartmentAnalysis } from '../api';

const DepartmentAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const response = await fetchDepartmentAnalysis();
      setData(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load department analysis');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading department data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="analysis-section">
      <h2>Department-wise Salary Analysis</h2>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Department</th>
              <th>Employees</th>
              <th>Total Salary (₹)</th>
              <th>Average Salary (₹)</th>
              <th>Min Salary (₹)</th>
              <th>Max Salary (₹)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((dept, index) => (
              <tr key={index}>
                <td><strong>{dept.department}</strong></td>
                <td>{dept.totalEmployees}</td>
                <td>₹{dept.totalSalary.toLocaleString()}</td>
                <td>₹{dept.averageSalary.toLocaleString()}</td>
                <td>₹{dept.minSalary.toLocaleString()}</td>
                <td>₹{dept.maxSalary.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DepartmentAnalysis;