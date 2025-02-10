const { Sequelize } = require("../../config/database");

module.exports =(sequelize,DataTypes)=>{
    const VideoAdCounter=sequelize.define('videoAdCounter',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        ad_id:{
            type:DataTypes.STRING,  
        },
        video_id:{
            type:DataTypes.STRING,
        },
        user_id:{
            type:DataTypes.STRING,
        },
        category_id:{
            type:DataTypes.STRING,
        },
        subcategory_id:{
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
    return VideoAdCounter;

}