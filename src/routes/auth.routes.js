const express = require("express");
const authController = require("../controllers/auth.controller");
const router = express.Router();
// POST:/api/auth/register
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
/**
 * - POST /api/auth/logout
 */
router.post("/logout", authController.userLogoutController)
module.exports = router;