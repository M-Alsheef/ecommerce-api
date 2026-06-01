/**
 * Order Items Validator Middleware
 */
const validateOrderItems = (req, res, next) => {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ 
            success: false, 
            message: "Items should be a non-empty array" 
        });
    }

    for (const item of items) {
        if (!item.order_id || !item.product_id || !item.quantity || !item.price_at_purchase) {
            return res.status(400).json({ 
                success: false, 
                message: "(order_id, product_id, quantity, price_at_purchase)" 
            });
        }
        
        if (item.quantity <= 0) {
            return res.status(400).json({ 
                success: false, 
                message: "should be greater than 0" 
            });
        }
    }

    next();
};

module.exports = { validateOrderItems };