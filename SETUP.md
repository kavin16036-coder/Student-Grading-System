# Quick Setup Guide

## Step-by-Step Instructions

### 1. Extract the ZIP file
- Extract `student-grading-system.zip` to your desired location

### 2. Install MySQL (if not already installed)
- Download from: https://dev.mysql.com/downloads/mysql/
- Install and remember your root password

### 3. Setup Database
Open MySQL Command Line or MySQL Workbench and run:

```sql
CREATE DATABASE student_grading;
USE student_grading;
```

Then execute all SQL commands from `backend/config/schema.sql`

### 4. Backend Setup

```bash
# Open terminal in backend folder
cd backend

# Install packages
npm install

# Create .env file (copy from .env.example)
# Update these values in .env:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=student_grading
JWT_SECRET=your-secret-key-here

# Start backend
npm start
```

Backend will run on http://localhost:5000

### 5. Frontend Setup

Open a NEW terminal window:

```bash
# Open terminal in frontend folder
cd frontend

# Install packages
npm install

# Create .env file (copy from .env.example)
# Should contain:
REACT_APP_API_URL=http://localhost:5000/api

# Start frontend
npm start
```

Frontend will open automatically at http://localhost:3000

### 6. Login

Use these credentials:
- **Admin**: admin@school.com / admin123
- **Teacher**: teacher1@school.com / admin123
- **Student**: student1@school.com / admin123

## Troubleshooting

### "Cannot connect to database"
- Check if MySQL is running
- Verify credentials in backend/.env
- Ensure database exists: `SHOW DATABASES;`

### "Module not found"
- Run `npm install` again in that directory
- Delete `node_modules` and `package-lock.json`, then `npm install`

### Port already in use
- Backend: Change PORT in .env
- Frontend: It will prompt for a different port

### CORS errors
- Ensure backend is running
- Check REACT_APP_API_URL in frontend/.env

## Need Help?
Check the detailed README.md in the main folder.
