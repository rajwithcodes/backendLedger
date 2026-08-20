# 💳 Ledger & Transaction Management API

<p align="center">
  A backend-focused financial ledger and transaction management system built from scratch using Node.js, Express.js, MongoDB and Mongoose.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-REST%20API-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb" />
  <img src="https://img.shields.io/badge/Mongoose-ODM-red?style=for-the-badge" />
  <img src="https://img.shields.io/badge/JWT-Authentication-purple?style=for-the-badge&logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Postman-API%20Testing-orange?style=for-the-badge&logo=postman" />
</p>

---

## 🌐 Live Demo

**Live API:**  
https://backendledger-3224.onrender.com/

**GitHub Repository:**  
https://github.com/rajwithcodes/backendLedger

> The root URL contains a complete project overview, architecture, API documentation and testing instructions.

---

# 📌 About The Project

This project is a backend system designed to simulate the core architecture of a simple financial transaction platform.

The main goal was not just to create CRUD APIs, but to understand how transaction-oriented backend systems handle:

- Authentication
- Accounts
- Financial transactions
- Ledger entries
- Balance calculation
- Idempotency
- Database transactions
- Token invalidation
- Transaction consistency

Instead of storing a mutable balance directly inside an account, the system derives the balance from the account's ledger entries.

```text
Balance = Total CREDIT - Total DEBIT
✨ Features
🔐 Authentication
User registration
User login
JWT-based authentication
HTTP cookie-based token storage
Protected routes
Token blacklisting on logout
System-user authorization
Password hashing using bcrypt
🏦 Account Management
Create account
Retrieve user's accounts
Check account balance
Account ownership validation
Account status management

Supported account statuses:

ACTIVE
FROZEN
CLOSED
💰 Ledger System

The ledger is the core of the financial system.

Every money movement generates an immutable ledger entry.

Debit

Represents money leaving an account.

Sender
   ↓
DEBIT
Credit

Represents money entering an account.

Receiver
   ↑
CREDIT

Ledger entries cannot be modified or deleted after creation.

🔄 Transaction Flow

A normal transaction follows this process:

Client Request
      │
      ▼
Validate Request
      │
      ▼
Validate Idempotency Key
      │
      ▼
Validate Accounts
      │
      ▼
Check Account Status
      │
      ▼
Calculate Sender Balance
      │
      ▼
Create Transaction
      │
      ▼
Create DEBIT Ledger Entry
      │
      ▼
Create CREDIT Ledger Entry
      │
      ▼
Mark Transaction Complete
      │
      ▼
Commit MongoDB Transaction
      │
      ▼
Send Email Notification
🧮 Balance Calculation

The account balance is derived from ledger entries.

Balance = Total Credits - Total Debits
Example

Suppose an account has:

CREDIT  ₹50,000
DEBIT   ₹10,000
----------------
Balance ₹40,000

When ₹5,000 is transferred:

Before:


Balance = ₹40,000




Transaction:


DEBIT ₹5,000




After:


Balance = ₹35,000

The balance is calculated from the ledger rather than manually incrementing or decrementing a balance field.

🔁 Transaction Idempotency

The transaction API requires an idempotencyKey.

Example:

{
  "fromAccount": "ACCOUNT_ID",
  "toAccount": "ACCOUNT_ID",
  "amount": 500,
  "idempotencyKey": "transfer-001"
}

If the same request is submitted again with the same idempotency key, the system checks whether the transaction already exists.

This helps prevent accidental duplicate processing when:

A client retries a request
Network problems cause a retry
A user clicks the transfer button multiple times
A request times out after being processed
🛡️ MongoDB Transactions

The transfer operation uses MongoDB sessions and transactions.

The following operations are treated as one logical unit:

Create Transaction
       +
Create DEBIT Ledger
       +
Create CREDIT Ledger
       ↓
   COMMIT

If an operation fails before the transaction is committed, the database transaction can be aborted instead of leaving partially completed financial records.

🔒 Immutable Ledger

Ledger records are intentionally protected from modification.

The schema uses immutable fields and middleware that prevents operations such as:

updateOne
updateMany
findOneAndUpdate
deleteOne
deleteMany
findOneAndDelete
findOneAndReplace

This prevents previously recorded financial ledger entries from being casually modified or deleted.

👤 System User & Initial Funds

The project supports a system-user flow for creating initial funds.

System Account
      │
      │ DEBIT
      ▼
User Account
      │
      │ CREDIT
      ▼
Initial Balance

Only an authenticated system user can access the initial-fund endpoint.

📧 Email Notifications

The backend includes an email service layer for:

Registration confirmation
Transaction notifications

This keeps email-related functionality separate from the controllers.

🏗️ Architecture
                    ┌──────────────────┐
                    │      Client      │
                    │ Postman / Frontend│
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ Express Routes   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ Authentication   │
                    │   Middleware     │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │   Controllers    │
                    └────────┬─────────┘
                             │
             ┌───────────────┼────────────────┐
             ▼               ▼                ▼
        User Model      Account Model    Transaction Model
             │               │                │
             │               │                ▼
             │               │          Ledger Model
             │               │                │
             └───────────────┴────────────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │     MongoDB      │
                    │    Atlas / DB    │
                    └──────────────────┘
📁 Project Structure
backendLedger/
│
├── src/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── account.controller.js
│   │   └── transaction.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── user.model.js
│   │   ├── account.model.js
│   │   ├── ledger.model.js
│   │   ├── transaction.model.js
│   │   └── blacklist.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── account.routes.js
│   │   └── transaction.routes.js
│   │
│   ├── services/
│   │   └── email.services.js
│   │
│   └── app.js
│
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .env
🛠️ Tech Stack
Technology	Purpose
Node.js	Backend runtime
Express.js	REST API framework
MongoDB	Database
Mongoose	MongoDB ODM
JWT	Authentication
bcryptjs	Password hashing
Cookie Parser	Cookie handling
Postman	API testing
MongoDB Atlas	Cloud database
Render	Backend deployment
📡 API Documentation
Authentication
Register
POST /api/auth/register

Request:

{
  "name": "Raj",
  "email": "raj@example.com",
  "password": "password123"
}
Login
POST /api/auth/login

Request:

{
  "email": "raj@example.com",
  "password": "password123"
}
Logout
POST /api/auth/logout

The JWT token is added to the blacklist and the authentication cookie is cleared.

🏦 Account APIs
Create Account
POST /api/accounts

Authentication required.

Authorization: Bearer <JWT>
Get User Accounts
GET /api/accounts/getAccounts

Authentication required.

Get Account Balance
GET /api/accounts/balance/:accountId

Authentication required.

Example:

GET /api/accounts/balance/65xxxxxxxxxxxxxxxxxxxx

Response:

{
  "message": "Here is your balance",
  "balance": 20000
}
💸 Transaction APIs
Create Transaction
POST /api/transaction

Authentication required.

Request:

{
  "fromAccount": "SENDER_ACCOUNT_ID",
  "toAccount": "RECEIVER_ACCOUNT_ID",
  "amount": 500,
  "idempotencyKey": "transfer-001"
}

Successful response:

{
  "message": "Transaction completed successfully",
  "transaction": {}
}
🏛️ Initial Funds
Create Initial Funds
POST /api/transaction/initial-funds

System-user authentication required.

Request:

{
  "toAccount": "ACCOUNT_ID",
  "amount": 20000,
  "idempotencyKey": "initial-fund-001"
}
🧪 API Testing With Postman

The complete API was tested using Postman.

The Postman collection contains requests for:

Authentication
├── Register
├── Login
└── Logout


Accounts
├── Create Account
├── Get Accounts
└── Get Balance


Transactions
├── Transfer Money
└── Initial Funds
Import Collection
Download the Postman collection.
Open Postman.
Select Import.
Select the collection JSON file.
Configure the API base URL.
Run the requests sequentially.
🚀 Running Locally
1. Clone the repository
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
2. Install dependencies
npm install
3. Configure environment variables

Create a .env file:

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret


EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password

Never commit your .env file to GitHub.

4. Start the server
npm start

Or during development:

npm run dev

The server will run on:

http://localhost:3000
🔐 Security Considerations

The project implements several security-related mechanisms:

Password hashing with bcrypt
JWT authentication
Protected routes
Account ownership verification
Token blacklisting
System-user authorization
Environment variables for secrets
Immutable ledger entries
Idempotency keys
MongoDB transactions
Never expose
.env
MongoDB credentials
JWT secret
Email credentials
Private API keys
Authentication tokens
📈 Engineering Concepts Demonstrated

This project helped me work with several backend engineering concepts:

REST API design
Authentication & authorization
JWT
Middleware
MongoDB schema design
Mongoose models
Database indexing
Compound indexes
MongoDB aggregation
MongoDB sessions
MongoDB transactions
Idempotency
Immutable financial records
Error handling
Service-layer architecture
Email integration
Cloud database deployment
API testing
🧠 Key Design Decision

One of the main design decisions in this project was not storing the current balance as a mutable field on the account.

Instead:

Account
   │
   ├── CREDIT ₹20,000
   ├── DEBIT  ₹5,000
   ├── CREDIT ₹2,000
   └── DEBIT  ₹1,000
             │
             ▼
      Balance = ₹16,000

This makes the ledger the source of truth for account balance.

🔮 Future Improvements

Possible improvements for the next version:

Refresh token rotation
Rate limiting
Request validation using Joi/Zod
Centralized error handling
Swagger / OpenAPI documentation
Transaction history API
Pagination
Advanced audit logs
Redis-based idempotency
Role-based access control
Better email templates
Automated unit and integration tests
Docker support
CI/CD pipeline
Monitoring and logging
Frontend dashboard
🎯 What I Learned

Building this project helped me understand that backend development is not only about creating API endpoints.

The more important part is thinking about:

What happens if a request is repeated?


What happens if one database operation fails?


Who is allowed to access an account?


How is the balance calculated?


Can a financial record be modified?


How do we keep related operations consistent?

These considerations pushed this project beyond a basic CRUD application and helped me understand more practical backend engineering concepts.

👨‍💻 Author
Raj

B.Tech Computer Science Engineering

Backend & Full Stack Developer

🔗 Links
🌐 Live API

https://backendledger-3224.onrender.com/

💻 GitHub

https://github.com/rajwithcodes/backendLedger

📦 Postman Collection

Add the collection inside the repository:

/postman/Ledger-API.postman_collection.json
⭐ If you found this project interesting

Feel free to explore the repository, test the APIs using the Postman collection, and share your feedback.

If you have suggestions for improving the architecture or making the transaction system more production-ready, I'd be happy to learn from them.

<p align="center"> Built with ❤️ while learning backend engineering. </p> ```
