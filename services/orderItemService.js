const OrderItem = require('../Model/orderItemModel');

class OrderItemService {


    async addItemsToOrder(items) {

        return await OrderItem.bulkCreate(items);
    }

    async getItemsByOrderId(orderId) {
        return await OrderItem.findAll({
            where: { order_id: orderId }
        });
    }
}

module.exports = new OrderItemService();