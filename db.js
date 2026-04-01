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