# AuthVault – React Frontend

A professional React frontend for your Express + JWT authentication API.

## Pages
- `/` — Landing page with API endpoint overview
- `/register` — Register with name, age, email, password
- `/login` — Login and receive JWT token (stored in localStorage)
- `/users` — Protected: fetches all users (requires JWT)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure your API URL
cp .env.example .env
# Edit .env → set REACT_APP_API_URL=http://localhost:5000

# 3. Start the dev server
npm start
```

## API Endpoints Expected
| Method | Path          | Description             |
|--------|---------------|-------------------------|
| POST   | /auth/signin  | Register new user       |
| POST   | /auth/login   | Login, returns JWT      |
| GET    | /users        | Get all users (protected) |

## Auth Flow
1. User registers via `/register` → POST /auth/signin
2. User logs in via `/login` → POST /auth/login → JWT saved to localStorage
3. `/users` page is protected → JWT sent as `Authorization: Bearer <token>` header
4. Logout clears token from localStorage
