const express = require('express')
const employee_model = require('../models/Employee')
const validate_request = require('../middleware/error_Handler.jsh')
const {
  create_employee_rules,
  update_employee_rules,
  get_by_id_rules,
  delete_rules
} = require('../middleware/validate')

const router = express.Router()

// GET /api/v1/emp/employees -> 200
router.get(`/employees`, async (req, res) => {
  try {
    const employee_list = await employee_model.find().lean()
    const shaped_list = employee_list.map(e => ({
      employee_id: `${e._id}`,
      first_name: e.first_name,
      last_name: e.last_name,
      email: e.email,
      position: e.position,
      salary: e.salary,
      date_of_joining: e.date_of_joining,
      department: e.department
    }))
    return res.status(200).json(shaped_list)
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

// POST /api/v1/emp/employees -> 201
router.post(`/employees`, create_employee_rules, validate_request, async (req, res) => {
  try {
    const created_employee = await employee_model.create(req.body)
    return res.status(201).json({
      message: `Employee created successfully.`,
      employee_id: `${created_employee._id}`
    })
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ status: false, message: `Employee email already exists` })
    }
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

// GET /api/v1/emp/employees/{eid} -> 200
router.get(`/employees/:eid`, get_by_id_rules, validate_request, async (req, res) => {
  try {
    const employee_doc = await employee_model.findById(req.params.eid).lean()
    if (!employee_doc) return res.status(404).json({ status: false, message: `Employee not found` })
    return res.status(200).json({
      employee_id: `${employee_doc._id}`,
      first_name: employee_doc.first_name,
      last_name: employee_doc.last_name,
      email: employee_doc.email,
      position: employee_doc.position,
      salary: employee_doc.salary,
      date_of_joining: employee_doc.date_of_joining,
      department: employee_doc.department
    })
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

// PUT /api/v1/emp/employees/{eid} -> 200
router.put(`/employees/:eid`, update_employee_rules, validate_request, async (req, res) => {
  try {
    const updated_employee = await employee_model.findByIdAndUpdate(
      req.params.eid,
      { ...req.body, updated_at: new Date() },
      { new: true }
    ).lean()
    if (!updated_employee) return res.status(404).json({ status: false, message: `Employee not found` })
    return res.status(200).json({ message: `Employee details updated successfully.` })
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

// DELETE /api/v1/emp/employees?eid=xxx -> 204
router.delete(`/employees`, delete_rules, validate_request, async (req, res) => {
  try {
    const { eid } = req.query
    console.log(`Deleting employee with id ${eid}`)
    const deleted_employee = await employee_model.findByIdAndDelete(eid)
    if (!deleted_employee) return res.status(404).json({ status: false, message: `Employee not found` })
    return res.status(204).end()
  } catch (err) {
    return res.status(500).json({ status: false, message: `Server error`, error: `${err.message}` })
  }
})

module.exports = router
