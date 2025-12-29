const db = require("../config/couchdb");
const jwt = require("jsonwebtoken");

exports.getUsers = async (req, res) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME || "token"];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const result = await db.find({ selector: { type: "user", project: decoded.project } });
    res.json(result.docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME || "token"];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id } = req.params;
    const { name, role } = req.body;

    const userDoc = await db.get(id);
    userDoc.name = name || userDoc.name;
    userDoc.role = role || userDoc.role;

    await db.insert(userDoc);
    res.json({ message: "User updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
