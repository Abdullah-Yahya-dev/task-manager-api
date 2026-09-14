# Task Manager API

A secure, production-ready REST API built with Node.js, Express, and MongoDB. Users can register, log in, and manage personal tasks with full CRUD, filtering, search, pagination, and role-based access control.

## Features

- JWT authentication with refresh token rotation
- Role-based access control (admin / user)
- Password hashing with bcryptjs
- Input validation with Joi
- Rate limiting and brute force protection
- Security headers with Helmet
- File uploads with Multer (avatar support)
- Structured logging with Winston + Morgan
- Full task CRUD with ownership enforcement
- Filter by status and priority
- Search by title (case-insensitive)
- Pagination support
- MongoDB aggregation pipelines
- Global error handling
- Centralized environment config

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB with Mongoose
- **Authentication** — JWT (access + refresh tokens)
- **Validation** — Joi
- **Security** — bcryptjs, Helmet, CORS, express-rate-limit
- **Uploads** — Multer
- **Logging** — Winston, Morgan

## Project Structure
task-manager-api/
├── src/
│ ├── config/
│ │ ├── db.js
│ │ ├── config.js
│ │ ├── logger.js
│ │ ├── multer.js
│ │ └── rateLimiter.js
│ ├── controllers/
│ │ ├── User.js
│ │ └── taskController.js
│ ├── middleware/
│ │ ├── authmiddleware.js
│ │ ├── authorize.js
│ │ ├── errorHandler.js
│ │ └── validate.js
│ ├── models/
│ │ ├── User.js
│ │ └── Task.js
│ ├── routes/
│ │ ├── User.js
│ │ └── taskRoutes.js
│ ├── validators/
│ │ ├── auth.validator.js
│ │ └── task.validator.js
│ └── app.js
├── logs/
│ └── .gitkeep
├── uploads/
│ └── .gitkeep
├── .env
├── .gitignore
└── package.json


## Getting Started

### Prerequisites

- Node.js installed
- MongoDB Atlas account (or local MongoDB)

### Installation

1. Clone the repository

```bash
git clone https://github.com/Abdullah-Yahya-dev/task-manager-api.git
cd task-manager-api
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the root directory
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_refresh_secret_key
NODE_ENV=development


4. Start the server

```bash
nodemon src/app.js
```

Server will run on `http://localhost:5000`

## API Endpoints

### Auth Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Register a new user | No |
| POST | `/api/v1/auth/login` | Login — returns access + refresh token | No |
| POST | `/api/v1/auth/refresh` | Get new access token | No |
| POST | `/api/v1/auth/logout` | Logout and invalidate refresh token | Yes |
| GET | `/api/v1/auth/profile` | Get current user profile | Yes |
| PUT | `/api/v1/auth/profile` | Update profile | Yes |
| PUT | `/api/v1/auth/profile/avatar` | Upload avatar image | Yes |

### Task Routes

| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/api/v1/tasks` | Get all tasks (with filters) | Yes | Any |
| POST | `/api/v1/tasks` | Create a new task | Yes | Any |
| GET | `/api/v1/tasks/stats` | Get task statistics | Yes | Any |
| GET | `/api/v1/tasks/:id` | Get a single task | Yes | Any |
| PUT | `/api/v1/tasks/:id` | Update a task | Yes | Any |
| DELETE | `/api/v1/tasks/:id` | Delete a task | Yes | Any |
| DELETE | `/api/v1/tasks/admin/all` | Delete all tasks | Yes | Admin |

### Query Parameters for GET /api/v1/tasks

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `status` | string | Filter by status | `?status=pending` |
| `priority` | string | Filter by priority | `?priority=high` |
| `search` | string | Search by title | `?search=report` |
| `page` | number | Page number | `?page=2` |
| `limit` | number | Results per page | `?limit=10` |

## Request Examples

### Register

```json
POST /api/v1/auth/register
Content-Type: application/json

{
    "name": "Abdullah Yahya",
    "email": "abdullah@example.com",
    "password": "SecurePass@123"
}
```

### Login

```json
POST /api/v1/auth/login
Content-Type: application/json

{
    "email": "abdullah@example.com",
    "password": "SecurePass@123"
}
```

### Refresh Token

```json
POST /api/v1/auth/refresh
Content-Type: application/json

{
    "refreshToken": "your_refresh_token"
}
```

### Create Task

```json
POST /api/v1/tasks
Authorization: Bearer <your_access_token>
Content-Type: application/json

{
    "title": "Complete project report",
    "description": "Finish the backend API documentation",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-12-01T12:00:00.000Z"
}
```

## Response Format

### Success

```json
{
    "pageNum": 1,
    "limitNum": 5,
    "count": 3,
    "total": 10,
    "tasks": []
}
```

### Error

```json
{
    "success": false,
    "message": "Error description here"
}
```

### Validation Error

```json
{
    "errors": ["Title is required", "Priority must be low, medium or high"]
}
```

## Schemas

### Task Schema

| Field | Type | Values | Default |
|-------|------|--------|---------|
| title | String | min 2, max 100 | required |
| description | String | any | optional |
| status | String | pending, in progress, completed | pending |
| priority | String | low, medium, high | medium |
| dueDate | Date | future dates only | optional |

### User Schema

| Field | Type | Values | Default |
|-------|------|--------|---------|
| name | String | any | required |
| email | String | valid email | required |
| password | String | min 8 chars, mixed case, number, special char | required |
| role | String | user, admin | user |
| avatar | String | file path | null |

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret key for access token |
| `JWT_REFRESH_SECRET` | Secret key for refresh token |
| `NODE_ENV` | Environment (development / production) |

## Author

**Abdullah Yahya**  
BSSE 2024 — University of Sialkot  
- GitHub: [@Abdullah-Yahya-dev](https://github.com/Abdullah-Yahya-dev)
- Email: abdullah.yahya.dev@gmail.com