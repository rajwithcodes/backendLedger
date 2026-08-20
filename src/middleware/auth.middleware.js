const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const { tokenBlackListModel } = require("../models/blacklist.model")


async function authMiddleware(req, res, next) {
    //finding the token in the cookie and the header part
    const token = req.cookies.token || req.headers.authorozation?.spilt(" ")[1]
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }
    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId);
        req.user = user;
        return next();
    } catch (err) {
        return res.status(401).json({
            message: "Invalid access, token is missing"
        })
    }


}
async function authSystemUserMiddleware(req, res, next) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized access, token is missing"
        })
    }
    const isBlacklisted = await tokenBlackListModel.findOne({ token })

    if (isBlacklisted) {
        return res.status(401).json({
            message: "Unauthorized access, token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId).select("+systemUser");
        if (!user.systemUser) {
            return res.status(403).json({
                message: "Forbidden access, not a system user"
            })
        }
        req.user = user;
        return next();


    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized access, access token is invalid"
        })
    }
}
module.exports = { authMiddleware, authSystemUserMiddleware };