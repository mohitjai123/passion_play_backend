const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const Custommer=sequelize.define('customer',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        name:DataTypes.STRING,
        email:{
            type:DataTypes.STRING,
            unique:true
        },
       mobileno:{
        type:DataTypes.STRING,
        unique:true
       },
        password:DataTypes.STRING,
        status:DataTypes.STRING,
        block_status:DataTypes.STRING,
        new_user_payment_status:DataTypes.STRING,
        image_path:DataTypes.STRING,                                                                                                                                                                       profileimagepath:DataTypes.STRING,
        image:DataTypes.STRING,
        type:{
           type:DataTypes.STRING,
            defaultValue:null,
        },
        type_property_id:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        promoter_code:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        promoter_code_user_id:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        promoter_code_create:{
            type:DataTypes.DATE,
            defaultValue:null,
        },
        promoter_code_expiry:{
            type:DataTypes.DATE,
        },
        desigination_school_person:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        city:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        state:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        pincode:{
            type:DataTypes.STRING,
            defaultValue:null,
        },
        refrelcode:{
            type:DataTypes.STRING,
             defaultValue:null,
         },
         subscription_status:{
            type:DataTypes.STRING,
             defaultValue:"0",
         },
         sub_exp_status:{
            type:DataTypes.STRING,
            defaultValue:"0",
         },
         subscription_id:{
            type:DataTypes.STRING,
            defaultValue:null,
         },
          device_token:{
            type:DataTypes.STRING,
            defaultValue:null,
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
    return Custommer;

}