const Employee = require('../models/Employee');

// 1. Calculate Total Salary of Each Employee
exports.getTotalSalaryPerEmployee = async (req, res) => {
  try {
    const result = await Employee.aggregate([
      {
        $project: {
          emp_id: 1,
          name: 1,
          department: 1,
          basic_salary: 1,
          hra: 1,
          allowances: 1,
          net_salary: { $add: ['$basic_salary', '$hra', '$allowances'] }
        }
      },
      { $sort: { net_salary: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. Department-wise Salary Analysis
exports.getDepartmentAnalysis = async (req, res) => {
  try {
    const result = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          totalEmployees: { $sum: 1 },
          totalSalary: { $sum: { $add: ['$basic_salary', '$hra', '$allowances'] } },
          averageSalary: { $avg: { $add: ['$basic_salary', '$hra', '$allowances'] } },
          minSalary: { $min: { $add: ['$basic_salary', '$hra', '$allowances'] } },
          maxSalary: { $max: { $add: ['$basic_salary', '$hra', '$allowances'] } }
        }
      },
      {
        $project: {
          department: '$_id',
          totalEmployees: 1,
          totalSalary: { $round: ['$totalSalary', 2] },
          averageSalary: { $round: ['$averageSalary', 2] },
          minSalary: { $round: ['$minSalary', 2] },
          maxSalary: { $round: ['$maxSalary', 2] },
          _id: 0
        }
      },
      { $sort: { totalSalary: -1 } }
    ]);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. Highest and Lowest Paid Employees
exports.getHighestLowestPaid = async (req, res) => {
  try {
    const [highest, lowest] = await Promise.all([
      Employee.aggregate([
        {
          $project: {
            emp_id: 1,
            name: 1,
            department: 1,
            net_salary: { $add: ['$basic_salary', '$hra', '$allowances'] }
          }
        },
        { $sort: { net_salary: -1 } },
        { $limit: 1 }
      ]),
      Employee.aggregate([
        {
          $project: {
            emp_id: 1,
            name: 1,
            department: 1,
            net_salary: { $add: ['$basic_salary', '$hra', '$allowances'] }
          }
        },
        { $sort: { net_salary: 1 } },
        { $limit: 1 }
      ])
    ]);
    
    res.json({
      highest: highest[0] || null,
      lowest: lowest[0] || null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. Average Salary of All Employees
exports.getAverageSalary = async (req, res) => {
  try {
    const result = await Employee.aggregate([
      {
        $group: {
          _id: null,
          averageSalary: { $avg: { $add: ['$basic_salary', '$hra', '$allowances'] } },
          totalPayroll: { $sum: { $add: ['$basic_salary', '$hra', '$allowances'] } },
          totalEmployees: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          averageSalary: { $round: ['$averageSalary', 2] },
          totalPayroll: { $round: ['$totalPayroll', 2] },
          totalEmployees: 1
        }
      }
    ]);
    res.json(result[0] || { averageSalary: 0, totalPayroll: 0, totalEmployees: 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 5. Get All Employees (for display)
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ name: 1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};