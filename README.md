# NoSqlExpenseTracker

A Node.js expense-management application that includes a MongoDB/Mongoose dependency alongside account, expense, AI-query, ranking, progress, premium, and download workflows.

## Overview

This repository is a NoSQL-oriented variant of the expense-tracking application. The Express server exposes browser pages and route groups for account access, expenses, AI-assisted queries, ranking, progress, premium features, and downloads.

## Technology Stack

- Node.js and Express 5
- MongoDB with Mongoose
- JSON Web Tokens and bcrypt
- Google GenAI SDK
- Cashfree payment SDK dependency
- Nodemailer and Brevo SDK dependencies
- Helmet, compression, CORS, and Morgan middleware

> **Database configuration note:** the dependency manifest includes both Mongoose and Sequelize/MySQL packages. Confirm which persistence paths are active before relying on this as a MongoDB-only deployment.

## Repository Structure

- `routes/` and `controller/` — route definitions and request handlers
- `model/` — data/model modules
- `middlewares/` — authentication and error handling
- `service/` and `util/` — supporting services and database setup
- `public/` and `views/` — frontend pages and assets
- `app.js` — Express application entry point

## Features visible in the application

- Account registration, login, and password recovery routes
- Expense operations
- AI-assisted query route
- Ranking and progress views
- Premium feature route
- Data download route

## Local Setup

1. Install Node.js and the database service required by the active persistence configuration.
2. Clone this repository.
3. Install dependencies using `npm install`.
4. Configure database access and the external-service credentials required by enabled features.

> **TODO: confirm** the supported database configuration, environment-variable names, schema initialization, and required credentials for AI, payment, and email integrations. Do not commit credentials.

5. Start the application using the configured npm development script.

## Route Groups

| Route | Purpose |
|---|---|
| `/login`, `/signup`, `/forgot` | Account access and recovery |
| `/expenses` | Expense operations (authenticated) |
| `/pro` | Premium feature area (authenticated) |
| `/ask` | AI-assisted query route (authenticated) |
| `/rank` | Ranking view (authenticated) |
| `/progress` | Progress view (authenticated) |
| `/download` | Data download route (authenticated) |

## Notes

- **TODO: confirm** the exact expense schema, AI request/response format, premium/payment workflow, download format, and whether MySQL/Sequelize remains in active use.
- No automated test suite is configured in the package scripts.

## Author

Hemanth Kumar Banka — [GitHub](https://github.com/hemanth0banka)
