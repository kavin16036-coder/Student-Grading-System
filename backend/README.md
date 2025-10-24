# Student Grading System - Backend

Backend API for the Student Grading System built with Node.js, Express, and MySQL.

## Features

- JWT-based authentication
- Role-based access control (Admin, Teacher, Student)
- RESTful API endpoints
- MySQL database integration
- Input validation
- Secure password hashing

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the database credentials and JWT secret

4. Initialize the database:
   ```bash
   # Login to MySQL
   mysql -u root -p

   # Run the schema
   source config/schema.sql
   ```

5. Start the server:
   ```bash
   # Development mode
   npm run dev

   # Production mode
   npm start
   ```

The server will start at `http://localhost:5000`

## Default Users

After running the database schema, these users are available:

- **Admin**: admin@school.com / admin123
- **Teacher**: teacher1@school.com / admin123
- **Student**: student1@school.com / admin123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### Subjects
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:id` - Get subject by ID
- `POST /api/subjects` - Create subject
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### Grades
- `POST /api/grades` - Create/update grade
- `GET /api/grades` - Get all grades
- `GET /api/grades/student/:studentId` - Get student grades
- `GET /api/grades/subject/:subjectId` - Get subject grades
- `GET /api/grades/report/:studentId` - Get student report
- `DELETE /api/grades/:id` - Delete grade

## Project Structure

```
backend/
├── config/
│   ├── db.js              # Database configuration
│   └── schema.sql         # Database schema
├── controllers/           # Request handlers
├── middleware/            # Auth & validation middleware
├── models/                # Database models
├── routes/                # API routes
├── server.js              # Entry point
├── package.json           # Dependencies
└── .env.example           # Environment variables template
```

## Technologies Used

- **Express.js** - Web framework
- **MySQL2** - Database driver
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Express Validator** - Input validation
- **CORS** - Cross-origin resource sharing
