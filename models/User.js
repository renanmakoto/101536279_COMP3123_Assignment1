const mongoose = require('mongoose')

const user_schema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    created_at: { type: Date, default: () => new Date() },
    updated_at: { type: Date, default: () => new Date() }
  },
  { collection: `users` }
)

user_schema.pre(`save`, function (next) {
  this.updated_at = new Date()
  next()
})

const user_model = mongoose.model(`User`, user_schema)
module.exports = user_model
