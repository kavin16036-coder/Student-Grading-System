# Student Grading System

A comprehensive web-based student grading system built with **React**, **Node.js**, **Express**, and **MySQL**. This system supports role-based access for Students, Teachers, and Administrators.

## 🎓 Project Overview

This is a full-stack application developed for managing student grades, subjects, and academic performance. The system provides:

- **Students**: View grades, track performance, generate reports
- **Teachers**: Enter and manage student grades, view class performance
- **Administrators**: Manage students, teachers, subjects, and system-wide analytics

## 📋 Features

### Student Portal
- View subject-wise grades
- Track academic performance
- Download report cards
- View teacher feedback

### Teacher Portal
- Enter and update student grades
- View student lists
- Manage subject assignments
- Generate grade reports

### Admin Portal
- Manage students, teachers, and subjects
- View system-wide statistics
- Access all grades and reports
- User management

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- Axios
- React Toastify
- Recharts

### Backend
- Node.js
- Express.js
- MySQL
- JWT Authentication
- Bcrypt

## 📁 Project Structure

```
student-grading-system/
├── backend/
│   ├── config/           # Database configuration
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Auth & validation
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── server.js         # Entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Installation Steps

#### 1. Clone or Extract the Project

```bash
# If you have the zip file, extract it
unzip student-grading-system.zip
cd student-grading-system
```

#### 2. Setup Database

```bash
# Login to MySQL
mysql -u root -p

# Run the database schema
source backend/config/schema.sql

# Or manually create the database
CREATE DATABASE student_grading;
```

#### 3. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and update database credentials
# nano .env or use any text editor

# Start the backend server
npm start
```

The backend will run on `http://localhost:5000`

#### 4. Setup Frontend

Open a new terminal window:

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Start the frontend
npm start
```

The frontend will open at `http://localhost:3000`

## 🔑 Default Login Credentials

After setting up the database, use these credentials to login:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@school.com | admin123 |
| Teacher | teacher1@school.com | admin123 |
| Student | student1@school.com | admin123 |

## 📡 API Endpoints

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
- `POST /api/subjects` - Create subject
- `PUT /api/subjects/:id` - Update subject
- `DELETE /api/subjects/:id` - Delete subject

### Grades
- `POST /api/grades` - Create/update grade
- `GET /api/grades/student/:studentId` - Get student grades
- `GET /api/grades/report/:studentId` - Get student report
- `DELETE /api/grades/:id` - Delete grade

## 🗄️ Database Schema

### Tables
- **users** - Authentication and user management
- **students** - Student information
- **teachers** - Teacher information
- **subjects** - Subject details
- **grades** - Grade records

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation
- SQL injection prevention

## 📝 Grading System

| Grade | Marks Range |
|-------|-------------|
| A+ | 90-100 |
| A | 80-89 |
| B | 70-79 |
| C | 60-69 |
| D | 50-59 |
| F | 0-49 |

## 🎯 Development

### Backend Development Mode
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development Mode
```bash
cd frontend
npm start  # Hot reload enabled
```

## 🏗️ Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

## 📊 Project Phases

This project was developed in 4 phases:

1. **Phase 1**: Problem statement, user stories, MVP features
2. **Phase 2**: Tech stack selection, architecture design
3. **Phase 3**: MVP implementation, testing
4. **Phase 4**: Enhancements, deployment

## 👨‍💻 Author

**B. Rishi**
- Roll No: 921023104301
- College: Nadar Saraswathi College of Engineering and Technology
- Department: CSE

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email: [Your Email]

---

**Note**: Make sure to update the `.env` files with your actual database credentials before running the application.
