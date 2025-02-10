const { Sequelize } = require("../../config/database");

module.exports =(sequelize,DataTypes)=>{
    const SendMoneyRequest=sequelize.define('send_money_request',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:{
            type:DataTypes.STRING,  
        },
        wallet_id:{
            type:DataTypes.STRING,
        },
        bank_account_id:{
            type:DataTypes.STRING,
        },
        sent_amount:{
            type:DataTypes.STRING,
        },
        finalbalance:{
            type:DataTypes.STRING,
        },
        status:{
            type:DataTypes.STRING,
        },
        merchant_reference_number:{
            type:DataTypes.STRING,
        },
        transaction_id:{
            type:DataTypes.STRING,
        },
        internal_id:{
            type:DataTypes.STRING,
        },
        account_holder_name:{
            type:DataTypes.STRING,
            default:null
        },
        account_no:{
            type:DataTypes.STRING,
            default:null,
            // unique:true
        },
        ifsc_code:{
            type:DataTypes.STRING, 
            default:null
             
        },
        bank_name:{
            type:DataTypes.STRING, 
            default:null 
        },
        branchname:{
            type:DataTypes.STRING,
            default:null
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
    return SendMoneyRequest;

}