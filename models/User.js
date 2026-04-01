// Unified User model helper — supports MongoDB or SQLite backends
if (process.env.DB && process.env.DB.toLowerCase() === 'mongo') {
    const mongoose = require('mongoose')

    const UserSchema = new mongoose.Schema({
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true }
    })

    const MUser = mongoose.models.User || mongoose.model('User', UserSchema)

    module.exports = {
        findOne: async (filter) => {
            const u = await MUser.findOne(filter).lean()
            if (!u) return null
            return { id: u._id.toString(), email: u.email, password: u.password }
        },
        create: async (user) => {
            const u = new MUser(user)
            await u.save()
            return { id: u._id.toString(), email: u.email, password: u.password }
        },
        findById: async (id) => {
            const u = await MUser.findById(id).lean()
            if (!u) return null
            return { id: u._id.toString(), email: u.email, password: u.password }
        }
    }

} else {
    const db = require('../db')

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
}