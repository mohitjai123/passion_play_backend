const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const VideoUploadContentType=sequelize.define('videoUploadContentType',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        video_id:DataTypes.STRING,
        user_id:DataTypes.STRING,
        // title:DataTypes.STRING,
        category_id:DataTypes.STRING,
        subcategory_id:DataTypes.STRING,
        contenttype_id:DataTypes.STRING,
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
    return VideoUploadContentType;
}
