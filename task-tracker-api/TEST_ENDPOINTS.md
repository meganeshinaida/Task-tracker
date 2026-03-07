# Task Tracker API - Test Endpoints & JSON Payloads

## Base URL
```
http://localhost:3000/api
```

---

## 📋 Task Endpoints

### 1. Create Task
**Endpoint:** `POST /api/tasks`  
**Description:** Create a new task

**Request Headers:**
```
Content-Type: application/json
```

**Request Body (JSON):**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the API endpoints",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-03-15",
  "category_id": 1
}
```

**Minimal Request (only required fields):**
```json
{
  "title": "Quick task"
}
```

**Success Response (201 Created):**
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the API endpoints",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-03-15T00:00:00.000Z",
  "category_id": 1,
  "created_at": "2026-03-07T10:30:00.000Z",
  "updated_at": "2026-03-07T10:30:00.000Z"
}
```

**Error Response (400 Bad Request):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Title is required",
      "path": "title",
      "location": "body"
    }
  ]
}
```

---

### 2. Get All Tasks
**Endpoint:** `GET /api/tasks`  
**Description:** Retrieve all tasks with optional filtering

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| status | String | Filter by status (Pending, In Progress, Completed, On Hold) |
| priority | String | Filter by priority (Low, Medium, High, Critical) |
| search | String | Full-text search in title and description |

**Request Examples:**

Get all tasks:
```
GET /api/tasks
```

Filter by status:
```
GET /api/tasks?status=Pending
```

Filter by priority:
```
GET /api/tasks?priority=High
```

Combined filters with search:
```
GET /api/tasks?status=In+Progress&priority=High&search=documentation
```

**Success Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "Complete project documentation",
    "description": "Write comprehensive documentation for the API endpoints",
    "priority": "High",
    "status": "Pending",
    "due_date": "2026-03-15T00:00:00.000Z",
    "category_id": 1,
    "category_name": "Development",
    "is_overdue": false,
    "created_at": "2026-03-07T10:30:00.000Z",
    "updated_at": "2026-03-07T10:30:00.000Z"
  },
  {
    "id": 2,
    "title": "Review pull requests",
    "description": "Review and merge pending PRs",
    "priority": "Medium",
    "status": "In Progress",
    "due_date": "2026-03-10T00:00:00.000Z",
    "category_id": 1,
    "category_name": "Development",
    "is_overdue": false,
    "created_at": "2026-03-06T09:00:00.000Z",
    "updated_at": "2026-03-07T08:00:00.000Z"
  }
]
```

**Empty Result (200 OK):**
```json
[]
```

---

### 3. Get Task by ID
**Endpoint:** `GET /api/tasks/:id`  
**Description:** Retrieve a specific task by its ID

**Request Example:**
```
GET /api/tasks/1
```

**Success Response (200 OK):**
```json
{
  "id": 1,
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the API endpoints",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-03-15T00:00:00.000Z",
  "category_id": 1,
  "category_name": "Development",
  "is_overdue": false,
  "created_at": "2026-03-07T10:30:00.000Z",
  "updated_at": "2026-03-07T10:30:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Task not found"
}
```

---

### 4. Update Task
**Endpoint:** `PUT /api/tasks/:id`  
**Description:** Update an existing task (partial updates supported)

**Request Example:**
```
PUT /api/tasks/1
```

**Request Body (Full Update):**
```json
{
  "title": "Complete API documentation",
  "description": "Write comprehensive documentation for all REST API endpoints",
  "priority": "Critical",
  "status": "In Progress",
  "due_date": "2026-03-20",
  "category_id": 2
}
```

**Request Body (Partial Update - only status):**
```json
{
  "status": "Completed"
}
```

**Request Body (Partial Update - only priority):**
```json
{
  "priority": "High"
}
```

**Success Response (200 OK):**
```json
{
  "id": 1,
  "title": "Complete API documentation",
  "description": "Write comprehensive documentation for all REST API endpoints",
  "priority": "Critical",
  "status": "In Progress",
  "due_date": "2026-03-20T00:00:00.000Z",
  "category_id": 2,
  "created_at": "2026-03-07T10:30:00.000Z",
  "updated_at": "2026-03-07T11:45:00.000Z"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Task not found"
}
```

**Error Response (400 Bad Request - Invalid Priority):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "Urgent",
      "msg": "Invalid priority",
      "path": "priority",
      "location": "body"
    }
  ]
}
```

---

### 5. Delete Task
**Endpoint:** `DELETE /api/tasks/:id`  
**Description:** Delete a task by its ID

**Request Example:**
```
DELETE /api/tasks/1
```

**Success Response (200 OK):**
```json
{
  "message": "Task deleted successfully"
}
```

**Error Response (404 Not Found):**
```json
{
  "error": "Task not found"
}
```

---

## 🔐 Validation Rules

### Task Title
- **Required:** Yes (for creation)
- **Type:** String
- **Length:** 1-255 characters

### Priority
- **Required:** No (defaults to "Medium")
- **Type:** String
- **Allowed Values:** `Low`, `Medium`, `High`, `Critical`

### Status
- **Required:** No (defaults to "Pending")
- **Type:** String
- **Allowed Values:** `Pending`, `In Progress`, `Completed`, `On Hold`

### Due Date
- **Required:** No
- **Type:** Date (ISO 8601 format)
- **Format:** `YYYY-MM-DD` or `YYYY-MM-DDTHH:MM:SS.sssZ`

### Category ID
- **Required:** No
- **Type:** Integer

---

## 🧪 cURL Test Commands

### Create Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Complete project documentation\",\"description\":\"Write comprehensive documentation\",\"priority\":\"High\",\"status\":\"Pending\",\"due_date\":\"2026-03-15\",\"category_id\":1}"
```

### Get All Tasks
```bash
curl http://localhost:3000/api/tasks
```

### Get Tasks with Filters
```bash
curl "http://localhost:3000/api/tasks?status=Pending&priority=High"
```

### Get Task by ID
```bash
curl http://localhost:3000/api/tasks/1
```

### Update Task
```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d "{\"status\":\"Completed\",\"priority\":\"Critical\"}"
```

### Delete Task
```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

---

## 📊 Sample Test Data

### Task 1 - Development
```json
{
  "title": "Implement user authentication",
  "description": "Add JWT-based authentication with login and registration endpoints",
  "priority": "Critical",
  "status": "In Progress",
  "due_date": "2026-03-10",
  "category_id": 1
}
```

### Task 2 - Testing
```json
{
  "title": "Write unit tests",
  "description": "Create comprehensive unit tests for all API endpoints",
  "priority": "High",
  "status": "Pending",
  "due_date": "2026-03-12",
  "category_id": 2
}
```

### Task 3 - Documentation
```json
{
  "title": "Update README",
  "description": "Add installation instructions and API documentation to README",
  "priority": "Medium",
  "status": "Pending",
  "due_date": "2026-03-14",
  "category_id": 3
}
```

### Task 4 - Bug Fix
```json
{
  "title": "Fix database connection pooling",
  "description": "Resolve connection timeout issues in production",
  "priority": "Critical",
  "status": "On Hold",
  "due_date": "2026-03-08",
  "category_id": 1
}
```

### Task 5 - Feature Request
```json
{
  "title": "Add task comments feature",
  "description": "Allow users to add comments to tasks for collaboration",
  "priority": "Low",
  "status": "Pending",
  "due_date": "2026-03-20",
  "category_id": 1
}
```

---

## ⚠️ Common Error Scenarios

### Invalid Priority Value
**Request:**
```json
{
  "title": "Test task",
  "priority": "Urgent"
}
```
**Response (400):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "Urgent",
      "msg": "Invalid priority",
      "path": "priority",
      "location": "body"
    }
  ]
}
```

### Invalid Status Value
**Request:**
```json
{
  "title": "Test task",
  "status": "Done"
}
```
**Response (400):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "Done",
      "msg": "Invalid status",
      "path": "status",
      "location": "body"
    }
  ]
}
```

### Invalid Date Format
**Request:**
```json
{
  "title": "Test task",
  "due_date": "15-03-2026"
}
```
**Response (400):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "15-03-2026",
      "msg": "Invalid date format",
      "path": "due_date",
      "location": "body"
    }
  ]
}
```

### Empty Title
**Request:**
```json
{
  "title": ""
}
```
**Response (400):**
```json
{
  "errors": [
    {
      "type": "field",
      "value": "",
      "msg": "Title is required",
      "path": "title",
      "location": "body"
    }
  ]
}
```

### Non-existent Task ID
**Request:**
```
GET /api/tasks/999
```
**Response (404):**
```json
{
  "error": "Task not found"
}
```

---

## 📝 Notes

1. All dates are returned in ISO 8601 format (UTC)
2. The `is_overdue` field is calculated automatically based on the current date
3. The `category_name` is joined from the categories table via the `tasks_view`
4. Partial updates are supported - only send the fields you want to change
5. Default values: `priority` = "Medium", `status` = "Pending"
