const jwt = require('jsonwebtoken')

const auth_jwt = (req, res, next) => {
  const auth_header = req.headers.authorization || ``
  const token = auth_header.startsWith(`Bearer `) ? auth_header.slice(7) : null
  if (!token) return res.status(401).json({ status: false, message: `Unauthorized` })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    req.user = payload
    next()
  } catch (err) {
    return res.status(401).json({ status: false, message: `Invalid or expired token` })
  }
}

module.exports = auth_jwt
