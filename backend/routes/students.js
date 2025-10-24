const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} = require('../controllers/studentController');
const { authMiddleware, checkRole } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Get all students (admin and teachers)
router.get('/', checkRole('admin', 'teacher'), getAllStudents);

// Get student by ID
router.get('/:id', getStudentById);

// Update student (admin only)
router.put('/:id', checkRole('admin'), updateStudent);

// Delete student (admin only)
router.delete('/:id', checkRole('admin'), deleteStudent);

module.exports = router;
