/**
 * Middleware لتحقق من صحة بيانات السلة (Cart)
 * يتأكد من وجود جميع الحقول المطلوبة (user_id, product_id, quantity, update_id)
 */
const validateCartItem = (req, res, next) => {
    const { user_id, product_id, quantity, update_id } = req.body;

    if (!user_id || !product_id || !quantity || !update_id) {
        return res.status(400).json({ 
            success: false, 
            message: 'All fields (user_id, product_id, quantity, update_id) are required.' 
        });
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
        return res.status(400).json({ 
            success: false, 
            message: 'Quantity must be a positive number.' 
        });
    }

    next();
};

module.exports = { 
    validateCartItem 
};