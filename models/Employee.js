const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  emp_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  basic_salary: { type: Number, required: true },
  hra: { type: Number, required: true },
  allowances: { type: Number, required: true }
}, { timestamps: true });

// Virtual field for net salary
employeeSchema.virtual('net_salary').get(function() {
  return this.basic_salary + this.hra + this.allowances;
});

module.exports = mongoose.model('Employee', employeeSchema);