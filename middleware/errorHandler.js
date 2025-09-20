const { validationResult } = require('express-validator')

const validate_request = (req, res, next) => {
  const result = validationResult(req)
  if (!result.isEmpty()) {
    return res.status(400).json({
      status: false,
      message: `Validation failed`,
      errors: result.array()
    })
  }
  next()
}

module.exports = validate_request
