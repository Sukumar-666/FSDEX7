import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="container">
      <header>
        <h1>🏢 Employee Payroll Analytics System</h1>
        <p>MongoDB Aggregation Framework | Real-time Salary Insights</p>
      </header>
      <Dashboard />
    </div>
  );
}

export default App;