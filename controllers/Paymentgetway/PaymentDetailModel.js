const { Sequelize } = require("../../config/database");

module.exports = (sequelize, DataTypes) => {
    const PaymentgetwayDetaildetail = sequelize.define('payment_detail', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        user_id: {
            type: DataTypes.STRING,
        },
        subscription_id: {
            type: DataTypes.STRING,
        },
        payment_getway_id: {
            type: String,
            type: DataTypes.STRING,
        },
        payment_getway_order_id: {
            type: String,
            type: DataTypes.STRING,
        },
        pay_amount: {
            type: String,
            type: DataTypes.STRING,
        },
        time: {
            type: String,
            type: DataTypes.STRING,
        },
        date: {
            type: String,
            type: DataTypes.STRING,
        },
        amount_refunded: {
            type: String,
            type: DataTypes.STRING,
        },
        contact: {
            type: String,
            type: DataTypes.STRING,

        },
        currency: {
            type: String,
            type: DataTypes.STRING,
        },
        description: {
            type: String,
            type: DataTypes.STRING,
        },
        email: {
            type: String,
            type: DataTypes.STRING,
        },
        international: {
            type: String,
            type: DataTypes.STRING,
        },
        method: {
            type: String,
            type: DataTypes.STRING,
        },
        payment_status: {
            type: String,
            type: DataTypes.STRING,

        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            name: 'createdAt',
            field: 'created_at'
        },
        updatedAt: {
            type: DataTypes.DATE,
            name: 'updatedAt',
            field: 'updated_at'
        }
    })
    return PaymentgetwayDetaildetail;
}