const Cart = require('../Model/Cart');
const Product = require('../Model/productModel');

class CartService {
    async addItemToCart(data) {
        const product = await Product.findByPk(data.product_id); // تحقق من وجود المنتج
        if (!product) {
            throw new Error('Product not found');
        }
        
        const cartItem = await Cart.create(data);
        return cartItem;
    }

    async getCartByUserId(userId) {
        return await Cart.findAll({ 
            where: { user_id: userId },
            include: [{
                model: Product,
                as: 'product', 
                attributes: ['id', 'name', 'price' ]
            }]
        });
    }

    async updateQuantity(id, quantity) {
        const item = await Cart.findByPk(id);
        if (!item) throw new Error('Cart item not found');
        item.quantity = quantity;
        return await item.save();
    }

    async removeItem(id) {
        return await Cart.destroy({ where: { id } });
    }

    async clearUserCart(userId) {
        return await Cart.destroy({ where: { user_id: userId } });
    }
}

module.exports = new CartService();