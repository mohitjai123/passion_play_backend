const { Sequelize } = require("../config/database");



module.exports =(sequelize,DataTypes)=>{

    const reportResult=sequelize.define('reportContent',{

        reportId :{

            type:DataTypes.INTEGER,

            autoIncrement:true,

            primaryKey:true,

        },

        categoryId:DataTypes.STRING,

        subcategoryId:DataTypes.STRING,

        videoId:DataTypes.STRING,

        reportingReason:DataTypes.STRING,

        reportedby:DataTypes.STRING,                                                                                                                                                                       

        videOwnerUserid:DataTypes.STRING,

   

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

    return reportResult;



}