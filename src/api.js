import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const fetchTotalSalaryPerEmployee = () => axios.get(`${API_URL}/total-salary-per-employee`);
export const fetchDepartmentAnalysis = () => axios.get(`${API_URL}/department-analysis`);
export const fetchHighestLowestPaid = () => axios.get(`${API_URL}/highest-lowest-paid`);
export const fetchAverageSalary = () => axios.get(`${API_URL}/average-salary`);
export const fetchAllEmployees = () => axios.get(`${API_URL}/employees`);