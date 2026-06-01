const express = require('express');
const router = express.Router();
const vendorController = require('../Controller/vendorController');
const { protect, isAdmin } = require('../middleware/checkRole');
const { validateVendorData } = require('../middleware/vendorMiddleware');

/**
 * @route   POST /api/vendors/register
 * @desc    Register a new store for the authenticated user
 * @access  Private (Authenticated Users)
 */
router.post(
    '/register', 
    protect, 
    validateVendorData, // Middleware added to clean data before controller
    vendorController.createVendor
);

/**
 * @route   GET /api/vendors
 * @desc    Get a list of all registered vendors
 * @access  Private (Admin Only)
 */
router.get(
    '/', 
    protect, 
    isAdmin, 
    vendorController.getAllVendors
);

/**
 * @route   GET /api/vendors/:id
 * @desc    Get detailed information for a specific vendor by ID
 * @access  Public
 */
router.get(
    '/:id', 
    vendorController.getVendorById
);

module.exports = router;