const express = require('express');
const router = express.Router();
const {
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher
} = require('../controllers/teacherController');
const { authMiddleware, checkRole } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Get all teachers
router.get('/', getAllTeachers);

// Get teacher by ID
router.get('/:id', getTeacherById);

// Update teacher (admin only)
router.put('/:id', checkRole('admin'), updateTeacher);

// Delete teacher (admin only)
router.delete('/:id', checkRole('admin'), deleteTeacher);

module.exports = router;
