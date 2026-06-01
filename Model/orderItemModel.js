const { DataTypes } = require('sequelize');
const sequelize = require('../Database/config');

const OrderItem = sequelize.define('OrderItem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { 
            model: 'orders',
            key: 'id' 
        }
    },
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { 
            model: 'Products', 
            key: 'id' 
        }
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    price_at_purchase: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'order_items',
    timestamps: true,
    underscored: true,
    freezeTableName: true 
});

module.exports = OrderItem;