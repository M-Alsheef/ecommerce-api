const OrderService = require('../services/orderservice');

class OrderController {
    static async create(req, res) {
        try {
            if (!req.user || !req.user.id) {
                return res.status(401).json({ message: "User not authenticated" });
            }

            const orderData = { 
                ...req.body, 
                user_id: req.user.id 
            }; 

            const newOrder = await OrderService.createOrder(orderData);
            res.status(201).json(newOrder);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async getMyOrders(req, res) {
        try {
            if (!req.user || !req.user.id) {
                return res.status(401).json({ message: "User not authenticated" });
            }

            const orders = await OrderService.getUserOrders(req.user.id);
            res.status(200).json(orders);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = OrderController;