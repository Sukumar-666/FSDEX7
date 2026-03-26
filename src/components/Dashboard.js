import React, { useState, useEffect } from 'react';
import { fetchAverageSalary } from '../api';
import SalaryStats from './SalaryStats';
import DepartmentAnalysis from './DepartmentAnalysis';
import TopLowestEmployees from './TopLowestEmployees';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await fetchAverageSalary();
      setStats(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load salary statistics');
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading payroll data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <SalaryStats stats={stats} />
      <DepartmentAnalysis />
      <TopLowestEmployees />
    </div>
  );
};

export default Dashboard;