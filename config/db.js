const mongoose = require('mongoose')

let connect_promise

const connect_db = async () => {
  if (connect_promise) return connect_promise
  connect_promise = mongoose
    .connect(process.env.MONGO_URI, { autoIndex: true })
    .then(() => {
      console.log(`MongoDB connected`)
      return mongoose.connection
    })
    .catch(err => {
      console.error(`Mongo connection error: ${err.message}`)
      throw err
    })
  return connect_promise
}

module.exports = connect_db
