const db = require("../db")

module.exports = {
    findOne: (filter) => {
        const stmt = db.prepare('SELECT * FROM users WHERE email = ?')
        return stmt.get(filter.email)
    },
    create: (user) => {
        const stmt = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)')
        const info = stmt.run(user.email, user.password)
        return { id: info.lastInsertRowid, ...user }
    },
    findById: (id) => {
        const stmt = db.prepare('SELECT * FROM users WHERE id = ?')
        return stmt.get(id)
    }
}