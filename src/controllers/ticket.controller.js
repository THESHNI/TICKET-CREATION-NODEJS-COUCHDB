const db = require("../config/couchdb");
const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.createTicket = async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    if (!title || !description) return res.status(400).json({ message: "Title and description required" });

    const token = req.cookies[process.env.COOKIE_NAME || "token"];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const ticket = {
      _id: `${process.env.PROJECT_NAME}_ticket:${Date.now()}`,
      type: "ticket",
      title,
      description,
      priority: priority || "medium",
      status: "open",
      user_id: decoded.user_id,
      project: decoded.project,
      createdAt: new Date().toISOString()
    };

    await db.insert(ticket);
    res.status(201).json({ message: "Ticket created", ticket });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getTickets = async (req, res) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME || "token"];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const result = await db.find({ selector: { type: "ticket", project: decoded.project } });
    res.json(result.docs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.updateTicket = async (req, res) => {
  try {
    const token = req.cookies[process.env.COOKIE_NAME || "token"];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id } = req.params;
    const { status, priority, title, description } = req.body;

    const ticket = await db.get(id);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    if (ticket.project !== decoded.project) return res.status(403).json({ message: "Forbidden" });

    ticket.status = status || ticket.status;
    ticket.priority = priority || ticket.priority;
    ticket.title = title || ticket.title;
    ticket.description = description || ticket.description;

    await db.insert(ticket);
    res.json({ message: "Ticket updated", ticket });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
