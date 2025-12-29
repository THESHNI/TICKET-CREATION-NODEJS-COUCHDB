const bcrypt = require("bcryptjs");
const { v4: uuid } = require("uuid");
const jwt = require("jsonwebtoken");
const db = require("../config/couchdb");

exports.signup = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body missing" });
    }

    const { name, email, password, user_id } = req.body;

    if (!name || !email || !password || !user_id) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = {
      _id: `${process.env.PROJECT_NAME}_user:${uuid()}`,
      type: "user",
      project: process.env.PROJECT_NAME,
      user_id,
      name,
      email,
      password: hash,
      role: "agent",
      createdAt: new Date().toISOString()
    };

    await db.insert(user);

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error("SIGNUP ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body missing" });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const result = await db.find({
      selector: {
        type: "user",
        project: process.env.PROJECT_NAME,
        email
      },
      limit: 1
    });

    if (!result.docs.length) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = result.docs[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie(process.env.COOKIE_NAME, token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax"
    });

    res.json({ message: "Login successful" });
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.logout = (req, res) => {
  res.clearCookie(process.env.COOKIE_NAME);
  res.json({ message: "Logged out successfully" });
};
