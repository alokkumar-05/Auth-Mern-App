# 🔐 Auth MERN App

A reusable **MERN stack authentication boilerplate** with JWT-based login, signup, and protected routes. Clone this into any new project to get auth up and running quickly.

## Features

- **Signup & Login** with email/password (hashed with bcrypt)
- **JWT authentication** with token-based session management
- **Protected routes** — private pages redirect to login if unauthenticated
- **Refresh handler** — persists auth state across page reloads via localStorage
- **Input validation** using Joi
- **Toast notifications** for success/error feedback

## Tech Stack

| Layer      | Tech                                      |
|------------|-------------------------------------------|
| Frontend   | React, React Router, React Toastify       |
| Backend    | Express, Node.js                          |
| Database   | MongoDB (Mongoose)                        |
| Auth       | JWT (jsonwebtoken), bcrypt                |
| Validation | Joi                                       |

## Project Structure

```
auth-mern-app/
├── backend/
│   ├── Controllers/    # Auth logic (signup, login)
│   ├── Middlewares/     # JWT verification middleware
│   ├── Models/          # Mongoose User model & DB connection
│   ├── Routes/          # Auth & Product routes
│   └── index.js         # Express server entry point
├── frontend/
│   └── src/
│       ├── pages/       # Login, Signup, Home components
│       ├── App.js       # Routes & private route guard
│       ├── RefreshHandler.js  # Auth persistence on refresh
│       └── utils.js     # Toast helper functions
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)

### 1. Clone the repo

```bash
git clone https://github.com/alokkumar-05/Auth-Mern-App.git
cd Auth-Mern-App
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

```bash
cd frontend
npm install
npm start
```

The app will be running at `http://localhost:3000`.

## API Endpoints

| Method | Route              | Description           | Auth Required |
|--------|--------------------|-----------------------|---------------|
| POST   | `/auth/signup`     | Register a new user   | No            |
| POST   | `/auth/login`      | Login & get JWT token | No            |
| GET    | `/products`        | Get products (sample) | Yes           |
| GET    | `/ping`            | Health check          | No            |

## Usage in Other Projects

This is meant to be a **starter template**. To use in a new project:

1. Clone this repo
2. Replace the `/products` route with your actual API
3. Update the `.env` with your MongoDB URI and JWT secret
4. Build on top of the existing auth flow

## License

MIT
