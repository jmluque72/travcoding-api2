const express = require('express');
const { body } = require('express-validator');
const { validate } = require('../middleware/validation');
const { 
  authenticateToken, 
  requireAdmin, 
  requireAdminOrModerator
} = require('../middleware/auth');
const {
  getAllUsers,
  getUserById,
  updateProfile,
  updateUser,
  deleteUser,
  deactivateUser,
  activateUser,
  getUserStats
} = require('../controllers/userController');
const { getProfile } = require('../controllers/authController');

const router = express.Router();

// Validation rules
const updateProfileValidation = [
  body('firstName')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters')
    .trim(),
  body('lastName')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters')
    .trim(),
  body('phone')
    .optional()
    .matches(/^\+?[\d\s-()]+$/)
    .withMessage('Please provide a valid phone number')
    .trim(),
  body('dateOfBirth')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid date')
    .custom((value) => {
      const age = Math.floor((Date.now() - new Date(value).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 13) {
        throw new Error('User must be at least 13 years old');
      }
      return true;
    }),
  body('avatar')
    .optional()
    .isURL()
    .withMessage('Please provide a valid URL for avatar')
];

const updateUserValidation = [
  body('firstName')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('First name must be between 2 and 50 characters')
    .trim(),
  body('lastName')
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage('Last name must be between 2 and 50 characters')
    .trim(),
  body('email')
    .optional()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('role')
    .optional()
    .isIn(['admin', 'user', 'moderator'])
    .withMessage('Role must be admin, user, or moderator'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive must be a boolean'),
  body('isEmailVerified')
    .optional()
    .isBoolean()
    .withMessage('isEmailVerified must be a boolean'),
  body('phone')
    .optional()
    .matches(/^\+?[\d\s-()]+$/)
    .withMessage('Please provide a valid phone number')
    .trim(),
  body('dateOfBirth')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid date')
    .custom((value) => {
      const age = Math.floor((Date.now() - new Date(value).getTime()) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 13) {
        throw new Error('User must be at least 13 years old');
      }
      return true;
    }),
  body('avatar')
    .optional()
    .isURL()
    .withMessage('Please provide a valid URL for avatar')
];

// Public routes (require authentication)
router.get('/profile', authenticateToken, getProfile);
router.put('/profile', authenticateToken, validate(updateProfileValidation), updateProfile);

// Admin routes
router.get('/', authenticateToken, requireAdmin, getAllUsers);
router.get('/stats', authenticateToken, requireAdmin, getUserStats);
router.get('/:id', authenticateToken, requireAdminOrModerator, getUserById);
router.put('/:id', authenticateToken, requireAdmin, validate(updateUserValidation), updateUser);
router.delete('/:id', authenticateToken, requireAdmin, deleteUser);
router.patch('/:id/deactivate', authenticateToken, requireAdmin, deactivateUser);
router.patch('/:id/activate', authenticateToken, requireAdmin, activateUser);

module.exports = router;
