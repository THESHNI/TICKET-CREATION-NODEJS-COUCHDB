const express = require("express");
const router = express.Router();
const validate = require("../middlewares/validate");
const { signupSchema, loginSchema } = require("../validations/auth.validation");
const authController = require("../controllers/auth.controller");


router.post("/signup", validate(signupSchema), authController.signup);
router.post("/login", validate(loginSchema), authController.login);
//router.post("/signup", authController.signup);
//router.post("/login", authController.login);
router.post("/logout", authController.logout);

module.exports = router;

