const express = require('express');
const router = express.Router();

const { 
    getAllProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../Controller/productController');

const { protect } = require('../Middleware/protect'); // MIddleware to protect routes
/**
 * @route   GET /api/products
 * @desc    Get a paginated list of all products
 * @access  Public
 */
router.get('/', getAllProducts);

/**
 * @route   POST /api/products
 * @desc    Create a new product
 * @access  Private
 */
router.post('/', protect, createProduct);

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product
 * @access  Private
 */
router.put('/:id', protect, updateProduct);

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete a product
 * @access  Private
 */
router.delete('/:id', protect, deleteProduct);

module.exports = router;