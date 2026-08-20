const express = require("express");
const router = express.Router();
const accountController = require("../controllers/account.controller")
const authMiddleware = require("../middleware/auth.middleware");

/**
 * - POST /api/accounts
 * - Create new account
 * - Protected Route
 */

router.post("/", authMiddleware.authMiddleware, accountController.createAccountController);

/**
 * - GET /api/accounts
 * - Get all the accounts of the logged in user
 * - Protected Route
 */



router.get("/getAccounts", authMiddleware.authMiddleware, accountController.getAllAccountController)
module.exports = router;

/**
 * - GET /api/accounts/balance/:accountId
 */

router.get("/balance/:accountId", authMiddleware.authMiddleware, accountController.getAccountBalance);
