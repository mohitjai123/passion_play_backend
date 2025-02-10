const { Sequelize } = require("../../config/database");

module.exports =(sequelize,DataTypes)=>{
    const CustomerWallet=sequelize.define('customer_wallet',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        wallet_amount:{
            type:DataTypes.INTEGER,  
        },
        user_id:{
            type:DataTypes.STRING,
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
    return CustomerWallet;

}