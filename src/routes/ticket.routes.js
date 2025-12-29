const express = require("express");
const router = express.Router();
const { createTicket, getTickets, updateTicket } = require("../controllers/ticket.controller");

router.post("/tickets", createTicket);
router.get("/tickets", getTickets);
router.patch("/tickets/:id", updateTicket);

module.exports = router;

