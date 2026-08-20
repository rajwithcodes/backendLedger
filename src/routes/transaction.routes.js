const express = require("express");
const authMiddleware = require("../middleware/auth.middleware")
const transactionController = require("../controllers/transaction.controller");
const Router = express.Router();

/**
 * - POST /api/transaction
 * - Create new transaction
 */

Router.post("/", authMiddleware.authMiddleware, transactionController.createTransaction);

/**
 * - POST /api/transactions/system/initial-funds
 * - Create initial funds transaction from system user
 */

Router.post("/initial-funds", authMiddleware.authSystemUserMiddleware, transactionController.initialFundCreation)

module.exports = Router;