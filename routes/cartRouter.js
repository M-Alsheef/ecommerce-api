const express = require('express');
const router = express.Router();

const cartController = require('../Controller/cartController');
const { validateCartItem } = require('../middleware/cartMiddleware');

// --- Define your routes ---

router.post('/cart', validateCartItem, cartController.addToCart);

router.get('/user/:userId', cartController.getCart);

router.put('/:id', cartController.updateItemQuantity);

router.delete('/:id', cartController.deleteItem);

module.exports = router;