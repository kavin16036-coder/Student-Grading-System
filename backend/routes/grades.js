const express = require('express');
const router = express.Router();
const {
  createOrUpdateGrade,
  getStudentGrades,
  getSubjectGrades,
  getAllGrades,
  getStudentReport,
  deleteGrade
} = require('../controllers/gradeController');
const { authMiddleware, checkRole } = require('../middleware/auth');
const { gradeValidation } = require('../middleware/validation');

// All routes require authentication
router.use(authMiddleware);

// Create or update grade (teachers and admin)
router.post('/', checkRole('admin', 'teacher'), gradeValidation, createOrUpdateGrade);

// Get all grades (admin only)
router.get('/', checkRole('admin'), getAllGrades);

// Get grades by student ID
router.get('/student/:studentId', getStudentGrades);

// Get grades by subject ID (teachers and admin)
router.get('/subject/:subjectId', checkRole('admin', 'teacher'), getSubjectGrades);

// Get student report
router.get('/report/:studentId', getStudentReport);

// Delete grade (admin and teachers)
router.delete('/:id', checkRole('admin', 'teacher'), deleteGrade);

module.exports = router;
