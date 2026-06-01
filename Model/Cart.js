const { DataTypes } = require('sequelize');
const sequelize = require('../Database/config');
const Product = require('./productModel');
const User = require('./userModel');

const Cart = sequelize.define('Cart', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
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
        allowNull: false,
        defaultValue: 1
    },

    update_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    }

}, {
    tableName: 'cart',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

Cart.belongsTo(Product, {
    foreignKey: 'product_id',
    as: 'product'
});

Cart.belongsTo(User, {
    foreignKey: 'user_id',
    as: 'user'
});

module.exports = Cart;