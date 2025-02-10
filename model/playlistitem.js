const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const PlayList=sequelize.define('playlistitem',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:{
            type:DataTypes.STRING,
        },
        playlist_id:{
            type:DataTypes.STRING, 
        },
        playlist_name:{
            type:DataTypes.STRING, 
        },
        content_id:{
            type:DataTypes.STRING, 
        },
        category_id:{
            type:DataTypes.STRING, 
        },
        subcategory_id:{
            type:DataTypes.STRING,  
        }
    })
    return PlayList;

}