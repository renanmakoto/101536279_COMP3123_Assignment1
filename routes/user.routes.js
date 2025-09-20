const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const user_model = require('../models/User')
const validate_request = require('../middleware/error_Handler.jsh')
const { signup_rules, login_rules } = require('../middleware/validate')

const router = express.Router()

// POST /api/v1/user/signup -> 201
router.post(`/signup`, signup_rules, validate_request, async (req, res) => {
  try {
    const { username, email, password } = req.body
    const existing_user = await user_model.findOne({ email })
    if (existing_user) {
      return res.status(409).json({ status: false, message: `Email already registered` })
    }
    const salt_rounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || `10`, 10)
    const hashed_password = await bcrypt.hash(password, salt_rounds)
    const created_user = await user_model.create({ username, email, password: hashed_password })
    return res.status(201).json({
      message: `User created successfully.`,
      user_id: `${created_user._id}`
    })
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

// POST /api/v1/user/login -> 200
router.post(`/login`, login_rules, validate_request, async (req, res) => {
  try {
    const { email, username, password } = req.body
    const user_doc = await user_model.findOne(email ? { email } : { username })
    if (!user_doc) {
      return res.status(401).json({ status: false, message: `Invalid Username and password` })
    }
    const password_ok = await bcrypt.compare(password, user_doc.password)
    if (!password_ok) {
      return res.status(401).json({ status: false, message: `Invalid Username and password` })
    }

    let jwt_token = null
    if (process.env.JWT_SECRET) {
      jwt_token = jwt.sign(
        { uid: `${user_doc._id}`, email: `${user_doc.email}` },
        process.env.JWT_SECRET,
        { expiresIn: `2h` }
      )
      console.log(`Issued token for user ${user_doc.email}`)
    }

    return res.status(200).json({
      message: `Login successful.`,
      jwt_token
    })
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

module.exports = router
