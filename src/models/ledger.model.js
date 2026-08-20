const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({
    account: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "Ledger should be associaited with account"],
        index: true,
        immutable: true, //ledger ko edit ya delete nhi kr skte hain
    },
    amount: {
        type: Number,
        required: true,
        immutable: true
    },
    transaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "transaction",
        required: true,
        index: true,
        immutable: true
    },
    type: {
        type: String,
        enum: {
            values: ["DEBIT", "CREDIT"],
            message: "Type can be either debit or credit"
        },
        required: true,
        immutable: true
    }
})

function preventLedgerMOdification() {
    throw new Error("Ledger enteries cant be modified");
}

ledgerSchema.pre('findOneAndUpdate', preventLedgerMOdification);
ledgerSchema.pre('updateOne', preventLedgerMOdification);
ledgerSchema.pre('deleteOne', preventLedgerMOdification);
ledgerSchema.pre('remove', preventLedgerMOdification);
ledgerSchema.pre('deleteMany', preventLedgerMOdification);
ledgerSchema.pre('updateMany', preventLedgerMOdification);
ledgerSchema.pre('findOneAndDelete', preventLedgerMOdification);
ledgerSchema.pre('findOneAndReplace', preventLedgerMOdification);

const ledgerModel = mongoose.model("ledger", ledgerSchema);
module.exports = {
    ledgerModel
}