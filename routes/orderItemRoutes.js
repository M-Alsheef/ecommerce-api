const express = require('express');
const router = express.Router();
const { addOrderItems, getOrderDetails } = require('../Controller/orderItemController');
const { protect } = require('../middleware/protect');
const { validateOrderItems } = require('../Middleware/orderItemValidator');

/**
 * @route   POST /api/order-items
 * @desc  
 */
router.post('/', protect, validateOrderItems, addOrderItems);

/**
 * @route   GET /api/order-items/:orderId
 */
router.get('/:orderId', protect, getOrderDetails);

module.exports = router;