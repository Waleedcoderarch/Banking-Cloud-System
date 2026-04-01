const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


// REGISTER
exports.register = async (req, res) => {
  try {

   console.log("BODY:", req.body);

    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // check existing user
    const existingUser = User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = User.create({
      email,
      password: hashedPassword
    });

    res.json({ message: "User registered successfully", user });

  } catch (err) {

    console.log("REGISTER ERROR:", err);

    res.status(500).json({
      message: "Registration failed",
      details: err.message
    });

  }
};



// LOGIN
exports.login = async (req, res) => {
  try {

    console.log("BODY:", req.body);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    console.log('FOUND USER:', { id: user.id, email: user.email });

    const match = await bcrypt.compare(password, user.password);

    console.log('PASSWORD MATCH:', match);

    if (!match) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch (err) {

    console.error("LOGIN ERROR:", err && err.stack ? err.stack : err);

    res.status(500).json({ message: "Login failed" });

  }
};