const { DataTypes } = require('sequelize');
const sequelize = require('../Database/config');
const User = require('./userModel'); 

const Vendor = sequelize.define('Vendor', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: 'users', 
            key: 'id'
        }
    },
    store_name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [2, 100] 
        }
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            is: /^[0-9+]+$/i 
        }
    }
}, {
    timestamps: true, 
    tableName: 'vendors',
});
Vendor.belongsTo(User, { foreignKey: 'user_id', onDelete: 'CASCADE' });
User.hasOne(Vendor, { foreignKey: 'user_id', onDelete: 'CASCADE' });

module.exports = Vendor;