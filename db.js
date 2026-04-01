// DB abstraction: supports MongoDB (via MONGO_URI) or SQLite (default)
if (process.env.DB && process.env.DB.toLowerCase() === 'mongo') {
  // For Mongo, ensure mongoose is connected in this module
  const mongoose = require('mongoose')

  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/authDB'

  mongoose.connect(mongoUri)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => {
      console.error('❌ MongoDB connection error:', err.message)
      process.exit(1)
    })

  module.exports = mongoose

} else {
  const Database = require('better-sqlite3')
  const path = require('path')

  const dbPath = path.join(__dirname, 'data.sqlite')

  const db = new Database(dbPath)

  // Initialize users table
  db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL
  );
  `)

  console.log('✅ SQLite DB ready at', dbPath)

  module.exports = db
}