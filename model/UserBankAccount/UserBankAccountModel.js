const { Sequelize } = require("../../config/database");
const uuid = require('uuid');

module.exports =(sequelize,DataTypes)=>{
    const UserBankAccount=sequelize.define('bank_account_detail',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:{
            type:DataTypes.STRING,
        }
        // ,
        // userwallet_id:{
        //     type: Sequelize.UUID,
        //     defaultValue: Sequelize.UUIDV4,
        //     allowNull: false,
        //     primaryKey: true
        // }
        ,
        account_holder_name:{
            type:DataTypes.STRING,
        },
        account_no:{
            type:DataTypes.STRING,
            unique:true
        },
        ifsc_code:{
            type:DataTypes.STRING, 
             
        },
        bank_name:{
            type:DataTypes.STRING,  
        },
        branchname:{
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
    return UserBankAccount;

}