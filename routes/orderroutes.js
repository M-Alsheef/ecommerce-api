const express = require('express');
const router = express.Router();
const OrderController = require('../Controller/ordercontroller');
const { validateOrder } = require('../middleware/ordervalidation');
const { protect } = require('../middleware/protect');

// Create a new order
router.post('/', protect, validateOrder, OrderController.create);

// Get orders for the authenticated user
router.get('/my-orders', protect, OrderController.getMyOrders);

module.exports = router;