# 🎓 School Management API

Live demo: https://school-management-theta-one.vercel.app/

Node.js + Express + TypeScript + MySQL REST API for managing school data with proximity-based sorting.

---

## 📁 Project Structure

```
school-management/
├── src/
│   ├── config/
│   │   ├── database.ts        ← MySQL connection pool
│   │   └── initDb.ts          ← Auto-creates schools table
│   ├── middleware/
│   │   └── errorHandler.ts    ← Global 404 & 500 handlers
│   ├── modules/
│   │   └── school/
│   │       ├── school.types.ts       ← TypeScript interfaces
│   │       ├── school.model.ts       ← Database queries
│   │       ├── school.controller.ts  ← Business logic
│   │       ├── school.routes.ts      ← URL endpoints
│   │       └── school.validation.ts  ← Input validation rules
│   ├── utils/
│   │   ├── distance.ts        ← Haversine formula
│   │   └── response.ts        ← Consistent JSON responses
│   ├── app.ts                 ← Express app config
│   └── server.ts              ← Entry point
├── .env.example               ← Copy this to .env
├── package.json
└── tsconfig.json
```

---

## ⚙️ STEP 1 — Install MySQL on Windows 11

1. Download **MySQL Installer** from: https://dev.mysql.com/downloads/installer/
2. Choose **"MySQL Server"** + **"MySQL Workbench"** during setup
3. Set a root password — remember it! You'll need it in `.env`
4. After install, open **MySQL Workbench**
5. Run this to create the database:

```sql
CREATE DATABASE school_management;
```

---

## ⚙️ STEP 2 — Install Node.js

1. Download Node.js LTS from: https://nodejs.org
2. Install it (default options are fine)
3. Verify in terminal:
```bash
node --version    # Should show v18+ or v20+
npm --version
```

---

## ⚙️ STEP 3 — Set Up the Project

```bash
# 1. Clone or copy the project folder, then open terminal inside it
cd school-management

# 2. Install all packages
npm install

# 3. Create your .env file (copy the example)
copy .env.example .env      # Windows CMD
# OR
cp .env.example .env        # PowerShell / Git Bash
```

Edit `.env` and fill in your MySQL password:
```
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_ROOT_PASSWORD
DB_NAME=school_management
```

---

## 🚀 STEP 4 — Run the Server

```bash
# Development mode (auto-restarts on file changes)
npm run dev

# OR build and run production
npm run build
npm start
```

You should see:
```
✅ Database initialized — schools table ready.
🎓 School Management API
🚀 Server running at http://localhost:3000
```

---

## 📡 API Endpoints

### POST /addSchool

Adds a new school to the database.

**Request:**
```
POST http://localhost:3000/addSchool
Content-Type: application/json

{
  "name": "Dhaka Residential Model College",
  "address": "Mohammadpur, Dhaka 1207",
  "latitude": 23.7628,
  "longitude": 90.3617
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Dhaka Residential Model College",
    "address": "Mohammadpur, Dhaka 1207",
    "latitude": 23.7628,
    "longitude": 90.3617
  }
}
```

**Validation Error Response (422):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "latitude", "message": "Latitude must be a number between -90 and 90" }
  ]
}
```

---

### GET /listSchools

Returns all schools sorted by distance from the user's location (nearest first).

**Request:**
```
GET http://localhost:3000/listSchools?latitude=23.8103&longitude=90.4125
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Schools fetched successfully",
  "data": {
    "user_location": { "latitude": 23.8103, "longitude": 90.4125 },
    "total": 2,
    "schools": [
      {
        "id": 2,
        "name": "Viqarunnisa Noon School",
        "address": "Bailey Road, Dhaka",
        "latitude": 23.7481,
        "longitude": 90.4106,
        "distance_km": 6.92
      },
      {
        "id": 1,
        "name": "Dhaka Residential Model College",
        "address": "Mohammadpur, Dhaka 1207",
        "latitude": 23.7628,
        "longitude": 90.3617,
        "distance_km": 8.21
      }
    ]
  }
}
```

---

## 🧪 Postman Collection Setup

1. Open Postman → **New Collection** → Name: `School Management API`

2. **Add Request 1 — Add School:**
   - Method: `POST`
   - URL: `http://localhost:3000/addSchool`
   - Body → raw → JSON:
   ```json
   {
     "name": "Dhaka Residential Model College",
     "address": "Mohammadpur, Dhaka 1207",
     "latitude": 23.7628,
     "longitude": 90.3617
   }
   ```

3. **Add Request 2 — List Schools:**
   - Method: `GET`
   - URL: `http://localhost:3000/listSchools`
   - Params tab → add:
     - Key: `latitude`  Value: `23.8103`
     - Key: `longitude` Value: `90.4125`

4. **Export Collection:**
   - Right-click collection → Export → Collection v2.1 → Save as `school-api.postman_collection.json`
   - Share the JSON file or upload to Postman via "Share Collection"

---

## 🌐 Deployment on Railway (Free Hosting)

Railway is the easiest free host for Node.js + MySQL.

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
# Create repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/school-management.git
git push -u origin main
```

### Step 2 — Deploy on Railway
1. Go to https://railway.app → Login with GitHub
2. **New Project** → **Deploy from GitHub repo** → select your repo
3. Railway auto-detects Node.js

### Step 3 — Add MySQL on Railway
1. In your Railway project → **New** → **Database** → **MySQL**
2. Click MySQL service → **Variables** tab
3. Copy the values into your app's environment variables:
   - `DB_HOST` = MYSQLHOST
   - `DB_PORT` = MYSQLPORT
   - `DB_USER` = MYSQLUSER
   - `DB_PASSWORD` = MYSQLPASSWORD
   - `DB_NAME` = MYSQLDATABASE
   - `NODE_ENV` = production

### Step 4 — Set Start Command
In Railway → Settings → set **Start Command**:
```
npm run build && npm start
```

Railway gives you a public URL like: `https://school-management-api.up.railway.app`

---

## 🔑 Validation Rules Summary

| Field     | Type   | Rules                              |
|-----------|--------|------------------------------------|
| name      | string | Required, max 255 chars            |
| address   | string | Required, max 500 chars            |
| latitude  | float  | Required, between -90 and 90       |
| longitude | float  | Required, between -180 and 180     |

---

## 🧠 Key Concepts Used

| Concept | Where | Why |
|---------|-------|-----|
| Connection Pool | `database.ts` | Reuses DB connections for speed |
| Parameterized Queries | `school.model.ts` | Prevents SQL injection |
| Haversine Formula | `distance.ts` | Accurate GPS distance calculation |
| Module Pattern | `modules/school/` | Separation of concerns |
| express-validator | `school.validation.ts` | Input sanitization before DB |
| dotenv | `.env` | Keeps secrets out of code |
