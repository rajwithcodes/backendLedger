require('dotenv').config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        type: 'OAuth2',
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN,
    }
});
//checking the configuration
transporter.verify((error, succes) => {
    if (error) {
        console.log("Failed to connect to mail server", error);
    } else {
        console.log("Ready to send the mail");
    }
});
//sending email function
const sendEmail = async (to, subject, text, html) => {
    try {
        const info = await transporter.sendMail({
            from: `"Raj Singhania"< ${process.env.EMAIL_USER}>`,
            to,
            subject,
            text,
            html
        })
        console.log('Message sent: %s ', info.messageId);
        console.log('Preview URL: %s ', nodemailer.getTestMessageUrl(info));
    } catch (error) {
        console.log("Error in sending the mail ", error);

    }

};

async function sendRegisterationEmail(userEmail, name) {
    const subject = "welcome to the ledger"
    const text = `Hola ${name}, \n\nThank you for registering to the backendLedger.
    We are excited to have you on board!`
    const html = `<p>Hola ${name},</p> <p>\n\nThank you for registering to the backendLedger.
    We are excited to have you on board!</p>`

    await sendEmail(userEmail, subject, text, html);
    console.log("Email Sent");
}
async function sendTransactionEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Successful!';
    const text = `Hello ${name},\n\nYour transaction of $${amount} to account ${toAccount} was successful.\n\nBest regards,\nThe Backend Ledger Team`;
    const html = `<p>Hello ${name},</p><p>Your transaction of $${amount} to account ${toAccount} was successful.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

    await sendEmail(userEmail, subject, text, html);
}
async function sendTransactionFailureEmail(userEmail, name, amount, toAccount) {
    const subject = 'Transaction Failed';
    const text = `Hello ${name},\n\nWe regret to inform you that your transaction of $${amount} to account ${toAccount} has failed. Please try again later.\n\nBest regards,\nThe Backend Ledger Team`;
    const html = `<p>Hello ${name},</p><p>We regret to inform you that your transaction of $${amount} to account ${toAccount} has failed. Please try again later.</p><p>Best regards,<br>The Backend Ledger Team</p>`;

    await sendEmail(userEmail, subject, text, html);
}

module.exports = {
    sendRegisterationEmail,
    sendTransactionEmail,
    sendTransactionFailureEmail

}