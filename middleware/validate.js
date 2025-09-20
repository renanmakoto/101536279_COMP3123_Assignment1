const { body, param, query } = require('express-validator')

const signup_rules = [
  body(`username`).isString().trim().notEmpty(),
  body(`email`).isEmail().normalizeEmail(),
  body(`password`).isString().isLength({ min: 6 })
]

const login_rules = [
  body(`email`).optional().isEmail().normalizeEmail(),
  body(`username`).optional().isString().trim(),
  body(`password`).isString().isLength({ min: 6 })
]

const create_employee_rules = [
  body(`first_name`).isString().trim().notEmpty(),
  body(`last_name`).isString().trim().notEmpty(),
  body(`email`).isEmail().normalizeEmail(),
  body(`position`).isString().trim().notEmpty(),
  body(`salary`).isNumeric(),
  body(`date_of_joining`).isISO8601().toDate(),
  body(`department`).isString().trim().notEmpty()
]

const update_employee_rules = [
  param(`eid`).isMongoId(),
  body(`first_name`).optional().isString().trim(),
  body(`last_name`).optional().isString().trim(),
  body(`email`).optional().isEmail().normalizeEmail(),
  body(`position`).optional().isString().trim(),
  body(`salary`).optional().isNumeric(),
  body(`date_of_joining`).optional().isISO8601().toDate(),
  body(`department`).optional().isString().trim()
]

const get_by_id_rules = [param(`eid`).isMongoId()]
const delete_rules = [query(`eid`).isMongoId()]

module.exports = {
  signup_rules,
  login_rules,
  create_employee_rules,
  update_employee_rules,
  get_by_id_rules,
  delete_rules
}
