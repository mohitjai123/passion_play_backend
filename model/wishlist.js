const { Sequelize } = require("../config/database");

module.exports =(sequelize,DataTypes)=>{
    const WishList=sequelize.define('wishlist',{
        id:{
            type:DataTypes.INTEGER,
            autoIncrement:true,
            primaryKey:true,
        },
        user_id:DataTypes.STRING,
        video_id:DataTypes.STRING,
        category_id:{
            type:DataTypes.STRING,
        },
       subcategory_id:{
        type:DataTypes.STRING,
       },
        // image_path:DataTypes.STRING,
        status:DataTypes.STRING,
        // video_path:DataTypes.STRING,                                                                                                                                                                       profileimagepath:DataTypes.STRING,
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
    return WishList;

}


