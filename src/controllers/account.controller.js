const accountModel = require("../models/account.model");

async function createAccountController(req, res) {
    const user = req.user;

    const account = await accountModel.create({
        user: user._id

    });
    res.status(201).json({
        message: "Account created",
        account: account
    })
}

async function getAllAccountController(req, res) {
    const user = req.user._id;
    const accounts = await accountModel.find({ user: user });
    if (!accounts) {
        return res.status(201).json({
            message: "No accounts are there create new account to view the accounts"
        })
    } return res.status(200).json({
        message: "You account details are:",
        accounts: accounts
    })
}
async function getAccountBalance(req, res) {
    const { accountId } = req.params;
    const account = await accountModel.findOne({
        _id: accountId,
        user: req.user._id
    })
    if (!account) {
        return res.status(404).json({
            message: "Account doesnt exist for the given user"
        })
    }
    const balance = await account.getBalance();

    return res.status(200).json({
        message: "Here is your balance",
        balance: balance
    })

}

module.exports = { createAccountController, getAllAccountController, getAccountBalance };