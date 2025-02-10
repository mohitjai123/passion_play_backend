const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const VideoUpload=sequelize.define('videoUpload',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:DataTypes.STRING,
        title:DataTypes.STRING,
       category_id:DataTypes.STRING,
        subcategory_id:DataTypes.STRING,
        video:DataTypes.STRING,
        video_path:DataTypes.STRING,
        image:DataTypes.STRING,
        image_path:DataTypes.STRING,
        desc:DataTypes.STRING,
        status:DataTypes.INTEGER,
        termaccepttanceStatus:DataTypes.STRING,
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
    return VideoUpload;
}


