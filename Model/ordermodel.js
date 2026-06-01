const { DataTypes } = require('sequelize');
const sequelize = require('../Database/config');

/**
 * Order Model
 * Represents the orders in the system using Sequelize
 */
const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id'
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'user_id'
    },
    total_price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'total_price'
    },
    status: {
        type: DataTypes.STRING(50),
        defaultValue: 'Pending',
        field: 'status'
    },
    shipping_address: {
        type: DataTypes.TEXT,
        allowNull: false,
        field: 'shipping_address'
    },
    update_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'update_id'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
    }
}, {
    tableName: 'orders',
    timestamps: false 
});

Order.createOrder = async function(orderData) {
    return await this.create(orderData);
};

Order.getAllByUserId = async function(userId) {
    return await this.findAll({
        where: { user_id: userId },
        order: [['created_at', 'DESC']]
    });
};

module.exports = Order;