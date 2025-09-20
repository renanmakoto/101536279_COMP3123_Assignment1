require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const connect_db = require('./config/db')

const user_routes = require('./routes/user.routes')
const employee_routes = require('./routes/employee.routes')
// const auth_jwt = require('./middleware/auth') // enable if you want to protect /emp

const app = express()
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

connect_db()

app.get('/', (req, res) => {
  res.json({ message: `COMP3123 Assignment 1 API running` })
})

// app.use(`/api/v1/emp`, auth_jwt, employee_routes) // protect if needed
app.use(`/api/v1/user`, user_routes)
app.use(`/api/v1/emp`, employee_routes)

app.use((req, res) => {
  res.status(404).json({ status: false, message: `Not Found` })
})

const port = process.env.PORT || 8080
app.listen(port, () => console.log(`Server listening on port ${port}`))
