const express = require('express');
const router = express.Router();
const {
  getAllSubjects,
  getSubjectById,
  createSubject,
  updateSubject,
  deleteSubject
} = require('../controllers/subjectController');
const { authMiddleware, checkRole } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Get all subjects
router.get('/', getAllSubjects);

// Get subject by ID
router.get('/:id', getSubjectById);

// Create subject (admin and teachers)
router.post('/', checkRole('admin', 'teacher'), createSubject);

// Update subject (admin and teachers)
router.put('/:id', checkRole('admin', 'teacher'), updateSubject);

// Delete subject (admin only)
router.delete('/:id', checkRole('admin'), deleteSubject);

module.exports = router;
