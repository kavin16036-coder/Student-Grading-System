const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const loginValidation = [
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').notEmpty().withMessage('Password is required'),
  validate
];

const registerValidation = [
  body('email').isEmail().withMessage('Invalid email address'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['student', 'teacher', 'admin']).withMessage('Invalid role'),
  body('name').notEmpty().withMessage('Name is required'),
  validate
];

const gradeValidation = [
  body('marks').isFloat({ min: 0, max: 100 }).withMessage('Marks must be between 0 and 100'),
  body('studentId').isInt().withMessage('Invalid student ID'),
  body('subjectId').isInt().withMessage('Invalid subject ID'),
  validate
];

module.exports = {
  validate,
  loginValidation,
  registerValidation,
  gradeValidation
};
