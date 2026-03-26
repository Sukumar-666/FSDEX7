const express = require('express');
const router = express.Router();
const {
  getTotalSalaryPerEmployee,
  getDepartmentAnalysis,
  getHighestLowestPaid,
  getAverageSalary,
  getAllEmployees
} = require('../controllers/employeeController');

router.get('/employees', getAllEmployees);
router.get('/total-salary-per-employee', getTotalSalaryPerEmployee);
router.get('/department-analysis', getDepartmentAnalysis);
router.get('/highest-lowest-paid', getHighestLowestPaid);
router.get('/average-salary', getAverageSalary);

module.exports = router;