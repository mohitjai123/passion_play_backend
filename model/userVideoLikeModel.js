const moment = require("moment");
const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const UserComments=sequelize.define('user_likes',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        category_id:{
            type:DataTypes.STRING,
        },
        user_id:{
            type:DataTypes.STRING,
        },
        subcategory_id:{
            type:DataTypes.STRING,
        },
        status:{
            type:DataTypes.STRING,
        },
        content_id:{
            type:DataTypes.STRING,  
        },
        userlike:{
            type:DataTypes.INTEGER,
        },
        unlike:{
            type:DataTypes.INTEGER
        },
        createdAt: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            name: 'createdAt',
            field: 'created_at',
            // get() {
            //     return moment(this.getDataValue('createdAt')).format();
            // }

        },
        updatedAt: {
            type: DataTypes.DATE,
            name: 'updatedAt',
            field: 'updated_at',
            // get() {
            //     return moment(this.getDataValue('createdAt')).format();
            // }
        } 
    })
    return UserComments;

}