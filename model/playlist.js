const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const PlayList=sequelize.define('playlist',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        playlist_name:{
            type:DataTypes.STRING,
        },
        user_id:{
            type:DataTypes.STRING,
        }
    })
    return PlayList;

}