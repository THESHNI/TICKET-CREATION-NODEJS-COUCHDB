const express = require("express");
const router = express.Router();
const { getUsers, updateUser } = require("../controllers/user.controller");

router.get("/users", getUsers);
router.put("/users/:id", updateUser);

module.exports = router;

  