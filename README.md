# Campus Placement & Internship App (with Authentication)

## Features
- User registration / login using bcrypt (hashed passwords) and JWT tokens.
- Registration checks for duplicate username/email.
- Dashboard (protected) example route.
- Add / list / delete records (records endpoints available publicly, dashboard demonstrates protected route usage).

## Setup
1. `npm install`
2. Set environment variables:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a strong secret for signing JWTs (optional; defaults to a placeholder)
3. `npm start`
4. Visit `http://localhost:3000`

## API
- POST /api/auth/register  { full_name, email, username, password } -> returns token
- POST /api/auth/login     { identifier (username or email), password } -> returns token
- GET /api/dashboard       protected, requires Authorization: Bearer &lt;token&gt;
- GET /api/records
- POST /api/records
- DELETE /api/records/:id

## Deploy to Render
- Push to GitHub, create new Web Service on Render, set `MONGODB_URI` and `JWT_SECRET` in Environment variables, build command `npm install`, start command `npm start`.
