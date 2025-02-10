const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const UserComments=sequelize.define('user_comments',{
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
        user_name:{
            type:DataTypes.STRING,
        },
        comment_text:{
            type:DataTypes.STRING,
        },
        content_id:{
            type:DataTypes.STRING,  
        },
        like:{
            type:DataTypes.INTEGER,
        },
        unlike:{
            type:DataTypes.INTEGER
        },
        date:{
            type:DataTypes.DATE
        },
        time:{
            type:DataTypes.STRING
        },
        status:{
            type:DataTypes.STRING
        },
        user_image_path:{
            type:DataTypes.STRING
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
    return UserComments;

}