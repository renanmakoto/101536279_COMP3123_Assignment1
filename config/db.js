const mongoose = require('mongoose')

const connect_db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { autoIndex: true })
    console.log(`MongoDB connected`)
  } catch (err) {
    console.error(`Mongo connection error: ${err.message}`)
    process.exit(1)
  }
}

module.exports = connect_db
