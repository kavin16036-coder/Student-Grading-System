# Student Grading System - Frontend

React-based frontend for the Student Grading System.

## Features

- Role-based dashboards (Student, Teacher, Admin)
- JWT authentication
- Responsive design
- Real-time grade management
- Performance analytics

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your backend API URL:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm start
   ```

The app will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/      # Reusable components
│   ├── context/         # React context (Auth)
│   ├── pages/           # Page components
│   ├── services/        # API services
│   ├── utils/           # Helper functions
│   ├── App.js           # Main app component
│   ├── App.css          # Global styles
│   └── index.js         # Entry point
├── package.json
└── .env.example
```

## Available Routes

- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Role-based dashboard
  - Student: View grades and performance
  - Teacher: Manage student grades
  - Admin: System administration

## Technologies Used

- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **Recharts** - Data visualization

## Default Test Accounts

- Admin: admin@school.com / admin123
- Teacher: teacher1@school.com / admin123
- Student: student1@school.com / admin123
