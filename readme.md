# Task Manager API

A secure REST API built with Node.js, Express, and MongoDB. Users can register, log in, and manage their personal tasks with full CRUD operations, filtering, search, and pagination.

## Features

- JWT-based authentication (register, login, protected routes)
- Password hashing with bcryptjs
- Full task CRUD — create, read, update, delete
- Ownership enforcement — users can only access their own tasks
- Filter tasks by status and priority
- Search tasks by title (case-insensitive)
- Pagination support
- MongoDB aggregation pipelines.
- Global error handling

## Tech Stack

- **Runtime** — Node.js
- **Framework** — Express.js
- **Database** — MongoDB with Mongoose
- **Authentication** — JSON Web Tokens (JWT)
- **Security** — bcryptjs, helmet, cors

## Project Structure

```
task-manager-api/
├── src/
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── controllers/
│   │   ├── User.js         # Auth controllers
│   │   └── taskController.js
│   ├── middleware/
│   │   ├── authmiddleware.js  # JWT verification
│   │   └── errorHandler.js   # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── User.js
│   │   └── taskRoutes.js
│   └── app.js
├── .env
├── .gitignore
└── package.json
```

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

```
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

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
| POST | `/api/v1/auth/login` | Login and get token | No |
| GET | `/api/v1/auth/profile` | Get current user profile | Yes |

### Task Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/v1/tasks` | Get all tasks (with filters) | Yes |
| POST | `/api/v1/tasks` | Create a new task | Yes |
| GET | `/api/v1/tasks/stats` | Get task statistics (counts by status & priority) | Yes |
| GET | `/api/v1/tasks/:id` | Get a single task | Yes |
| PUT | `/api/v1/tasks/:id` | Update a task | Yes |
| DELETE | `/api/v1/tasks/:id` | Delete a task | Yes |

### Query Parameters for GET /api/v1/tasks

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `status` | string | Filter by status | `?status=pending` |
| `priority` | string | Filter by priority | `?priority=high` |
| `search` | string | Search by title | `?search=report` |
| `page` | number | Page number | `?page=2` |
| `limit` | number | Results per page | `?limit=10` |

Combine filters: `?status=pending&priority=high&search=report&page=1&limit=5`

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

### Create Task

```json
POST /api/v1/tasks
Authorization: Bearer <your_token>
Content-Type: application/json

{
    "title": "Complete project report",
    "description": "Finish the backend API documentation",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-04-05T12:00:00.000Z"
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

## Task Schema

| Field | Type | Values | Default |
|-------|------|--------|---------|
| title | String | any | required |
| description | String | any | optional |
| status | String | pending, in progress, completed | pending |
| priority | String | low, medium, high | medium |
| dueDate | Date | any valid date | optional |

## Password Requirements

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (@$!%*?&)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port (default 5000) |
| `MONGODB_URL` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |

## Author

**Abdullah Yahya**
- GitHub: [@Abdullah-Yahya-dev](https://github.com/Abdullah-Yahya-dev)
- Email: abdullah.yahya.dev@gmail.com
