const Order = require('../Model/ordermodel');

class OrderService {
    static async createOrder(orderData) {

        return await Order.create(orderData);
    }

    static async getUserOrders(userId) {

        return await Order.getAllByUserId(userId);
    }
}

module.exports = OrderService;