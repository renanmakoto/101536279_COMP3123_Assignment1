require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const connect_db = require('./config/db')
const user_routes = require('./routes/user.routes')
const employee_routes = require('./routes/employee.routes')

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.use((req, res, next) => {
  const original = req.originalUrl
  const has_query = original.includes(`?`)
  const parts = original.split(`?`)
  const path_only = parts[0]
  const query_part = parts[1] || ``
  if (path_only.length > 1 && path_only.endsWith(`/`)) {
    const normalized_path = path_only.replace(/\/+$/, ``)
    const destination = has_query ? `${normalized_path}?${query_part}` : normalized_path
    return res.redirect(308, destination)
  }
  next()
})

app.use(async (req, res, next) => {
  try {
    await connect_db()
    next()
  } catch (e) {
    res.status(500).json({ status: false, message: `DB connect failed` })
  }
})

app.get('/', (req, res) => {
  res.json({ message: `COMP3123 Assignment 1 API running` })
})

app.use(`/api/v1/user`, user_routes)
app.use(`/api/v1/emp`, employee_routes)

app.use((req, res) => {
  res.status(404).json({ status: false, message: `Not Found` })
})

module.exports = app
