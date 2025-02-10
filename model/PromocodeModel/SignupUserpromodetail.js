const { Sequelize } = require("../../config/database");

module.exports =(sequelize,DataTypes)=>{
    const Signupuserpromocodedetail=sequelize.define('signupuser_promocode_detail',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:{
            type:DataTypes.STRING,  
        },
        promocode:{
            type:DataTypes.STRING,
        },
        promocode_userid:{
            type:DataTypes.STRING,
        },
        promocode_use_status:{
            type:DataTypes.STRING,
        },
        status:{
            type:DataTypes.STRING,
        },
        promocodeusercommision:{
            type:DataTypes.STRING,
        },
        userdiscountvalue:{
            type:DataTypes.STRING,
        },
        buysubscriptiondetail_id:{
            type:DataTypes.STRING,
        },
        schoole_promoter_id:{
            type:DataTypes.STRING,
            defaultValue:null
        },
        school_promoter_code:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        school_promoter_commision:{
            type:DataTypes.STRING,
            defaultValue:null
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
    return Signupuserpromocodedetail;

}