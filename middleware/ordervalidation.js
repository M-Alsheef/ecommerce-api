const validateOrder = (req, res, next) => {
    const { total_price, status, shipping_address, update_id } = req.body;
    const allowedStatuses = ['Pending', 'Shipped', 'Delivered'];

    if (!total_price || !shipping_address || !update_id) {
        return res.status(400).json({ message: "all fields are required" });
    }

    if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({ message: "invalid order status" });
    }

    next();
};

module.exports = { validateOrder };