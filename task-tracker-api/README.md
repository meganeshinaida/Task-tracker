# Task Tracker API

A RESTful API for task management built with Node.js, Express.js, and PostgreSQL.

## Features

- 🔐 User Authentication (JWT-based)
- 📝 Task CRUD Operations
- 🔍 Task Filtering & Search
- 🏷️ Task Categories
- ⚡ Priority & Status Management
- 📅 Due Date Tracking
- 🔎 Full-Text Search

## Tech Stack

| Component | Technology |
|-----------|------------|
| Runtime | Node.js (ESM) |
| Framework | Express.js v5 |
| Database | PostgreSQL |
| Auth | JWT (jsonwebtoken) |
| Password Hashing | bcryptjs |
| Validation | express-validator |

## Quick Start

### Prerequisites
- Node.js v18+
- PostgreSQL v14+

### Installation

```bash
# Clone and install
npm install

# Create database (see SETUP.md for detailed instructions)
# Run schema.sql in PostgreSQL

# Configure environment
# Edit .env with your database credentials

# Start server
npm run server
```

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Get user profile (protected) |

### Tasks (All require authentication)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/tasks` | Create task |
| GET | `/api/tasks` | Get all user tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

## Example Usage

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Create Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"My Task","priority":"High","status":"Pending"}'
```

## Project Structure

```
task-tracker-api/
├── src/
│   ├── app.js                 # Express app
│   ├── server.js              # Entry point
│   ├── config/
│   │   └── db.js              # Database connection
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── task.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── user.model.js
│   │   └── task.model.js
│   └── routes/
│       ├── auth.routes.js
│       └── task.routes.js
├── schema.sql                 # Database schema
├── .env                       # Environment variables
└── package.json
```

## Documentation

- 📖 [Architecture Documentation](ARCHITECTURE.md)
- 🧪 [Testing Guide](TESTING.md)
- ⚙️ [Setup Instructions](SETUP.md)

## License

ISC
