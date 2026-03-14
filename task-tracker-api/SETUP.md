# Task Tracker API - Setup Instructions

## Step 1: Set Up PostgreSQL Database

### Option A: Using pgAdmin (Recommended for Windows)
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click "Databases" → "Create" → "Database"
4. Name: `task_tracker`
5. Click "Save"
6. Open Query Tool for the new database
7. Open and run `schema.sql` file

### Option B: Using psql Command Line
```bash
# Open PowerShell and run:
$env:PGPASSWORD="your_postgres_password"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -c "CREATE DATABASE task_tracker;"
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres -d task_tracker -f "schema.sql"
```

### Option C: Using psql Interactive
```bash
# Run psql
& "C:\Program Files\PostgreSQL\18\bin\psql.exe" -U postgres

# Then in psql:
CREATE DATABASE task_tracker;
\c task_tracker
\i schema.sql
\q
```

## Step 2: Update .env File

Edit `.env` with your PostgreSQL password:
```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=task_tracker
DB_PASSWORD=YOUR_ACTUAL_PASSWORD
DB_PORT=5432
JWT_SECRET=your-super-secret-jwt-key-change-in-production
PORT=3000
```

## Step 3: Install Dependencies
```bash
npm install
```

## Step 4: Start Server
```bash
npm run server
```

## Step 5: Test Endpoints

### Health Check
```bash
curl http://localhost:3000/health
```

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Get Profile (replace TOKEN with actual token)
```bash
curl -X GET http://localhost:3000/api/auth/profile ^
  -H "Authorization: Bearer TOKEN"
```

---

## Quick Test Script (PowerShell)

Save as `test-api.ps1`:
```powershell
$baseUrl = "http://localhost:3000"

# Test health
Write-Host "Testing health endpoint..." -ForegroundColor Cyan
Invoke-RestMethod -Uri "$baseUrl/health" | ConvertTo-Json

# Register
Write-Host "`nRegistering user..." -ForegroundColor Cyan
$register = Invoke-RestMethod -Uri "$baseUrl/api/auth/register" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"username":"testuser","email":"test@example.com","password":"password123"}'
$token = $register.token
$register | ConvertTo-Json

# Login
Write-Host "`nLogging in..." -ForegroundColor Cyan
$login = Invoke-RestMethod -Uri "$baseUrl/api/auth/login" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","password":"password123"}'
$login | ConvertTo-Json

# Get Profile
Write-Host "`nGetting profile..." -ForegroundColor Cyan
$headers = @{ Authorization = "Bearer $token" }
Invoke-RestMethod -Uri "$baseUrl/api/auth/profile" -Headers $headers | ConvertTo-Json

Write-Host "`nAll tests completed!" -ForegroundColor Green
```
