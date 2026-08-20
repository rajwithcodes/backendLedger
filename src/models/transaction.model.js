const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Sender account is required"],
        index: true

    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Receiver account is required"],
        index: true

    },
    status: {
        type: String,
        enum: {
            values: ["PENDING", "COMPLETE", "FAILED", "REVERSED"],
            message: "Status can be PENDING, COMPLETE, FAILED or REVERSED"
        },
        default: "PENDING"
    },
    amount: {
        type: Number,
        required: [true, "Amount is required to be sent"],
        min: [0, "Transaction cant be negative"]
    },
    idempotencyKey: {
        type: String,
        required: [true, "idempotencyKey is required for creating a transaction"],
        unique: true,
        index: true
    }
}, {
    timestamps: true
})

const transactionModel = mongoose.model("transaction", transactionSchema);
module.exports = {
    transactionModel
}