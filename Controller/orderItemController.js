const orderItemService = require('../Services/orderItemService');

const addOrderItems = async (req, res) => {
    try {
        const { items } = req.body; 

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: "No items provided" });
        }

        const newItems = await orderItemService.addItemsToOrder(items);
        res.status(201).json({ success: true, items: newItems });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

const getOrderDetails = async (req, res) => {
    try {
        const items = await orderItemService.getItemsByOrderId(req.params.orderId);
        res.status(200).json({ success: true, data: items });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { addOrderItems, getOrderDetails };