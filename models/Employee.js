const mongoose = require('mongoose')

const employee_schema = new mongoose.Schema(
  {
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    position: { type: String, required: true, trim: true },
    salary: { type: Number, required: true, min: 0 },
    date_of_joining: { type: Date, required: true },
    department: { type: String, required: true, trim: true },
    created_at: { type: Date, default: () => new Date() },
    updated_at: { type: Date, default: () => new Date() }
  },
  { collection: `employees` }
)

employee_schema.pre(`save`, function (next) {
  this.updated_at = new Date()
  next()
})

const employee_model = mongoose.model(`Employee`, employee_schema)
module.exports = employee_model
