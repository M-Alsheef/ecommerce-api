const { DataTypes } = require('sequelize');
const sequelize = require('../Database/config');

/**
 * Category Model
 * Represents the product categories in the system
 */
const Category = sequelize.define('Category', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id'
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, 
        field: 'name'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
    }
}, {
    tableName: 'categories', 
    timestamps: false 
});

module.exports = Category;