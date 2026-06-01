const express = require('express');
const router = express.Router();

// 1. Import Controllers
const userController = require('../Controller/userController');

// 2. Import Middlewares
const { protect, isAdmin } = require('../middleware/checkRole');
const { validateSignup, validateLogin } = require('../middleware/userValidator');
/**
 * @section Public Routes
 * Routes that don't require authentication but need data validation
 */

// Register a new user
// Validation middleware runs BEFORE the controller to ensure clean data
router.post('/signup', validateSignup, userController.createUser);

// User login
router.post('/login', validateLogin, userController.signIn);

/**
 * @section Protected Routes (User/Admin Shared)
 * Routes that require a valid JWT token
 */

// Get a specific user profile by ID
router.get('/user/:id', protect, userController.getUserById);

// Update user details
router.put('/:id', protect, userController.updateUser);

/**
 * @section Admin Routes
 * Routes restricted to users with 'admin' role only
 */

// Fetch all users (Optional: query by role using /api/users?role=admin)
router.get('/', protect, isAdmin, userController.getUsers);

// Delete a user (Soft delete)
router.delete('/:id', protect, isAdmin, userController.deleteUser);

module.exports = router;