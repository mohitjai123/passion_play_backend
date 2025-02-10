const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const EmailOtp=sequelize.define('emailotp',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        email:{
            type:DataTypes.STRING,
        },
       otp:{
        type:DataTypes.STRING,
       },
    })
    return EmailOtp;

}