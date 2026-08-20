const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const emailService = require("../services/email.services")
const { tokenBlackListModel } = require("../models/blacklist.model")

/**
 * User register controller
 * POST: /api/auth/register
 */
async function registerUser(req, res) {
    try {
        const { email, name, password } = req.body;

        // Check if email already exists
        const isExist = await userModel.findOne({ email });

        if (isExist) {
            return res.status(422).json({
                message: "User already exists with this mailId",
                status: "Failed to register"
            });
        }

        // Create user
        const user = await userModel.create({
            email,
            name,
            password
        });

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Store token in cookie
        res.cookie("token", token);
        await emailService.sendRegisterationEmail(user.email, user.name);

        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,

            },

            "token": token
        });


    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
}
/**
 * - User login Controller
 * - Post: /api/auth/login
 */
async function loginUser(req, res) {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
        return res.status(401).json({
            message: "Email or password is not valid"
        });
    }
    const isValidPassword = user.comparePassword(password);

    if (!isValidPassword) {
        return res.status(401).json({
            message: "paasword or email is not valid"
        })
    }
    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    // Store token in cookie
    res.cookie("token", token);

    return res.status(200).json({
        message: `welcome ${user.name}`,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,

        },

        "token": token
    });



}
/**
 * - User Logout Controller
 * - POST /api/auth/logout
  */
async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }



    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })

}


module.exports = {
    registerUser,
    loginUser,
    userLogoutController
};