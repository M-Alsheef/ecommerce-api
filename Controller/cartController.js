const cartService = require('../services/cartService');
const Product = require('../Model/productModel');

exports.addToCart = async (req, res) => {
    try {
        const { user_id, product_id, quantity, update_id } = req.body;

        const product = await Product.findByPk(product_id);
        if (!product) {
            return res.status(404).json({ success: false, error: 'Product not found' });
        }

        const item = await cartService.addItemToCart({ user_id, product_id, quantity, update_id });

        res.status(201).json({ success: true, data: item });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.getCart = async (req, res) => {
    try {
        const { userId } = req.params;

        const items = await cartService.getCartByUserId(userId);

        res.status(200).json({ success: true, data: items });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.updateItemQuantity = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        const updated = await cartService.updateQuantity(id, quantity);

        res.status(200).json({ success: true, data: updated });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

exports.deleteItem = async (req, res) => {
    try {
        const { id } = req.params;

        await cartService.removeItem(id);

        res.status(200).json({ success: true, message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};