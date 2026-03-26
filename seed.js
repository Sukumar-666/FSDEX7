const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('./models/Employee'); // ✅ Correct path

dotenv.config();

const sampleEmployees = [
  { emp_id: "E101", name: "John Paul", department: "HR", basic_salary: 45000, hra: 8000, allowances: 3000 },
  { emp_id: "E102", name: "Mary Johnson", department: "IT", basic_salary: 60000, hra: 10000, allowances: 5000 },
  { emp_id: "E103", name: "Sam Wilson", department: "Finance", basic_salary: 55000, hra: 9000, allowances: 4000 },
  { emp_id: "E104", name: "David Brown", department: "IT", basic_salary: 65000, hra: 11000, allowances: 7000 },
  { emp_id: "E105", name: "Rose Davis", department: "HR", basic_salary: 48000, hra: 8500, allowances: 3500 },
  { emp_id: "E106", name: "Michael Lee", department: "Sales", basic_salary: 52000, hra: 9500, allowances: 4500 },
  { emp_id: "E107", name: "Sarah Chen", department: "IT", basic_salary: 70000, hra: 12000, allowances: 8000 },
  { emp_id: "E108", name: "Robert Kumar", department: "Finance", basic_salary: 58000, hra: 10000, allowances: 5000 },
  { emp_id: "E109", name: "Emily White", department: "Sales", basic_salary: 49000, hra: 8500, allowances: 4000 },
  { emp_id: "E110", name: "Daniel Martinez", department: "HR", basic_salary: 51000, hra: 9000, allowances: 4200 }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Employee.deleteMany({});
    await Employee.insertMany(sampleEmployees);
    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();