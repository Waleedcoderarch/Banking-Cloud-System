require("dotenv").config()

const express = require("express")
const cors = require("cors")
// Initialize SQLite DB (db.js runs initialization on require)
require("./db")

const authRoutes = require("./routes/authRoutes")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use("/api", authRoutes)

// Test route
app.get("/", (req, res) => {
    res.send("Server is running")
})

// Logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next()
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
})