# Task Tracker API - Architecture Documentation

## 1. System Overview

The Task Tracker API is a RESTful web application built with Node.js and Express.js that allows users to manage tasks with authentication and authorization. The system follows the **MVC (Model-View-Controller)** architectural pattern.

---

## 2. Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │   Postman   │  │   Browser   │  │   Mobile Application    │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ HTTP/REST (JSON)
┌─────────────────────────────────────────────────────────────────┐
│                      API GATEWAY LAYER                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              Express.js Application (app.js)            │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐ │   │
│  │  │   CORS      │  │   JSON      │  │   Auth          │ │   │
│  │  │ Middleware  │  │  Parser     │  │  Middleware     │ │   │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘ │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        ROUTE LAYER                              │
│  ┌─────────────────────┐       ┌─────────────────────┐         │
│  │   /api/auth/*       │       │   /api/tasks/*      │         │
│  │   auth.routes.js    │       │   task.routes.js    │         │
│  └─────────────────────┘       └─────────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     CONTROLLER LAYER                            │
│  ┌─────────────────────┐       ┌─────────────────────┐         │
│  │  auth.controller.js │       │  task.controller.js │         │
│  │  - register()       │       │  - createTask()     │         │
│  │  - login()          │       │  - getTasks()       │         │
│  │  - getProfile()     │       │  - getTaskById()    │         │
│  │                     │       │  - updateTask()     │         │
│  │                     │       │  - deleteTask()     │         │
│  └─────────────────────┘       └─────────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       MODEL LAYER                               │
│  ┌─────────────────────┐       ┌─────────────────────┐         │
│  │   user.model.js     │       │   task.model.js     │         │
│  │  - create()         │       │  - create()         │         │
│  │  - findByEmail()    │       │  - findAll()        │         │
│  │  - findById()       │       │  - findById()       │         │
│  │  - findByUsername() │       │  - update()         │         │
│  │                     │       │  - delete()         │         │
│  └─────────────────────┘       └─────────────────────┘         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                  PostgreSQL Database                    │   │
│  │  ┌──────────┐  ┌────────────┐  ┌────────────┐         │   │
│  │  │  users   │  │   tasks    │  │ categories │         │   │
│  │  │  table   │  │   table    │  │   table    │         │   │
│  │  └──────────┘  └────────────┘  └────────────┘         │   │
│  │                                                       │   │
│  │  ┌──────────────────────────────────────────┐         │   │
│  │  │         tasks_view (Database View)       │         │   │
│  │  └──────────────────────────────────────────┘         │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 3. Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Runtime | Node.js (ESM) | JavaScript runtime environment |
| Framework | Express.js v5 | Web application framework |
| Database | PostgreSQL | Relational database management |
| Authentication | JWT (jsonwebtoken) | Stateless authentication |
| Password Hashing | bcryptjs | Secure password storage |
| Validation | express-validator | Input validation middleware |
| CORS | cors | Cross-origin resource sharing |

---

## 4. Database Schema

### 4.1 ER Diagram

```
┌─────────────────────┐
│       users         │
├─────────────────────┤
│ PK  id              │
│     username (UK)   │
│     email (UK)      │
│     password        │
│     created_at      │
│     updated_at      │
└─────────────────────┘
         │
         │ 1:N
         ▼
┌─────────────────────┐       ┌─────────────────────┐
│       tasks         │       │     categories      │
├─────────────────────┤       ├─────────────────────┤
│ PK  id              │       │ PK  id              │
│     title           │       │     name            │
│     description     │       │ FK  user_id         │
│     priority        │       │     created_at      │
│     status          │       └─────────────────────┘
│     due_date        │                │
│ FK  user_id         │                │ 1:N
│ FK  category_id     │                ▼
│     created_at      │       ┌─────────────────────┐
│     updated_at      │       │    tasks_view       │
└─────────────────────┘       │ (joins + computed)  │
                              └─────────────────────┘
```

### 4.2 Table Definitions

**users**
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| username | VARCHAR(50) | NOT NULL, UNIQUE |
| email | VARCHAR(255) | NOT NULL, UNIQUE |
| password | VARCHAR(255) | NOT NULL (hashed) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

**tasks**
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| title | VARCHAR(255) | NOT NULL |
| description | TEXT | - |
| priority | VARCHAR(20) | CHECK (Low, Medium, High, Critical) |
| status | VARCHAR(20) | CHECK (Pending, In Progress, Completed, On Hold) |
| due_date | DATE | - |
| user_id | INTEGER | FK → users(id) |
| category_id | INTEGER | FK → categories(id) |

**categories**
| Column | Type | Constraints |
|--------|------|-------------|
| id | SERIAL | PRIMARY KEY |
| name | VARCHAR(100) | NOT NULL |
| user_id | INTEGER | FK → users(id) ON DELETE CASCADE |

---

## 5. API Endpoints

### 5.1 Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/profile` | Get user profile | Yes |

### 5.2 Task Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/tasks` | Create task | Yes |
| GET | `/api/tasks` | Get all user tasks | Yes |
| GET | `/api/tasks/:id` | Get task by ID | Yes |
| PUT | `/api/tasks/:id` | Update task | Yes |
| DELETE | `/api/tasks/:id` | Delete task | Yes |

---

## 6. Authentication Flow

```
┌──────────┐                              ┌──────────┐
│  Client  │                              │  Server  │
└────┬─────┘                              └────┬─────┘
     │                                        │
     │  POST /api/auth/register               │
     │  {username, email, password}           │
     │───────────────────────────────────────>│
     │                                        │ Hash password
     │                                        │ Store in DB
     │                                        │ Generate JWT
     │  201 OK                                │
     │  {user, token}                         │
     │<───────────────────────────────────────│
     │                                        │
     │  Store token (localStorage/cookies)    │
     │                                        │
     │  GET /api/tasks                        │
     │  Authorization: Bearer <token>         │
     │───────────────────────────────────────>│
     │                                        │ Verify JWT
     │                                        │ Execute query
     │  200 OK                                │
     │  {tasks}                               │
     │<───────────────────────────────────────│
```

---

## 7. Security Features

1. **Password Hashing**: bcryptjs with salt rounds of 10
2. **JWT Authentication**: Stateless token-based auth with 7-day expiration
3. **Input Validation**: express-validator for all user inputs
4. **SQL Injection Prevention**: Parameterized queries with PostgreSQL
5. **CORS Protection**: Configurable cross-origin policies
6. **User Isolation**: Tasks scoped to authenticated user

---

## 8. Project Structure

```
task-tracker-api/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   ├── config/
│   │   └── db.js              # Database connection pool
│   ├── controllers/
│   │   ├── auth.controller.js # Authentication logic
│   │   └── task.controller.js # Task CRUD logic
│   ├── middleware/
│   │   ├── auth.middleware.js # JWT verification
│   │   └── validation.middleware.js
│   ├── models/
│   │   ├── user.model.js      # User data operations
│   │   └── task.model.js      # Task data operations
│   ├── routes/
│   │   ├── auth.routes.js     # Auth route definitions
│   │   └── task.routes.js     # Task route definitions
│   └── utils/
├── .env                       # Environment variables
├── .gitignore
├── package.json
├── schema.sql                 # Database schema
└── TEST_ENDPOINTS.md          # Testing documentation
```

---

## 9. Setup Instructions

### Prerequisites
- Node.js v18+
- PostgreSQL v14+

### Installation

```bash
# Install dependencies
npm install

# Create database
psql -U postgres
CREATE DATABASE task_tracker;

# Run schema
psql -U postgres -d task_tracker -f schema.sql

# Configure environment
# Edit .env with your database credentials

# Start server
npm run server
```

---

## 10. Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3000 |
| DB_USER | PostgreSQL username | - |
| DB_HOST | PostgreSQL host | localhost |
| DB_NAME | Database name | task_tracker |
| DB_PASSWORD | PostgreSQL password | - |
| DB_PORT | PostgreSQL port | 5432 |
| JWT_SECRET | JWT signing secret | - |

---

## 11. Testing with cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get Profile (replace TOKEN)
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"

# Create Task
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"title":"My Task","description":"Test task","priority":"High"}'
```
