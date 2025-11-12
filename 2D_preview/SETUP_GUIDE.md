# 2D Preview Setup Guide

## Quick Start (3 Steps)

### Step 1: Install MongoDB

**Option A - Local MongoDB:**

1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install and start MongoDB service

**Option B - MongoDB Atlas (Cloud):**

1. Create free account at https://www.mongodb.com/atlas
2. Create a cluster and get connection string
3. Create `.env` file in `server` folder with: `MONGODB_URI=your_connection_string`

### Step 2: Start Backend Server

```bash
# Terminal 1
cd 2D_preview/server
npm install
npm run seed:parts    # Load bike parts data into database
npm start            # Server runs on http://localhost:5001
```

### Step 3: Start Frontend Server

```bash
# Terminal 2
cd 2D_preview/client
npm install --legacy-peer-deps    # Fixes TypeScript version conflict
npm start                        # App opens at http://localhost:3000
```

## Troubleshooting

### Backend Server Issues:

- **Error: "MongoDB connection failed"**

  - Make sure MongoDB is running locally OR
  - Check your MongoDB Atlas connection string in `.env`

- **Error: "Port 5001 already in use"**
  - Kill existing process: `lsof -ti:5001 | xargs kill -9`
  - Or change port in `server.js`

### Frontend Issues:

- **Error: "ERR_CONNECTION_REFUSED"**
  - Backend server is not running
  - Check if http://localhost:5001/api/health returns data

### Database Issues:

- **Error: "No parts found"**
  - Run seeding script: `npm run seed:parts`
  - Check MongoDB has data: Use MongoDB Compass or Atlas dashboard

## Verification Steps

1. **Backend Health Check:**

   - Visit: http://localhost:5001/api/health
   - Should return: `{"success": true, "message": "Bike Builder API is running"}`

2. **Categories API:**

   - Visit: http://localhost:5001/api/parts/categories
   - Should return array of bike part categories

3. **Frontend:**
   - Visit: http://localhost:3000
   - Should show bike builder interface with parts loading

## Common Commands

```bash
# Check if MongoDB is running (Windows)
net start | find "MongoDB"

# Check if ports are in use
netstat -ano | findstr :5001
netstat -ano | findstr :3000

# Kill process on port (Windows)
taskkill /PID <PID_NUMBER> /F
```
