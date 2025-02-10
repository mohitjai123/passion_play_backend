const { Sequelize, DataTypes } = require("sequelize");
const Seequelize = require("sequelize");

// const sequelize = new Sequelize("wwdpai_apicimena", "wwdpai_apicinema", "NvnX5LPT#ud2",{
//   host: "localhost",
//   port: "3306",
//   dialect: "mysql",
//   pool: { max: 5, min: 0, idle: 10000 },
//   timezone: '+05:30'
// });

const sequelize = new Sequelize("passion_play", "root", "", {
  host: "localhost",
  port: "3306",
  dialect: "mysql",
  pool: { max: 5, min: 0, idle: 10000 },
});

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected !");
  })
  .catch((err) => {
    console.log("Error" + err);
  });
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
// db.users = require('../model/users')(sequelize,DataTypes)
db.customer = require("../model/users")(sequelize, DataTypes);
// db.categories= require('../model/videocategory')(sequelize,DataTypes)
// db.subcategory= require('../model/videoSubCategory')(sequelize,DataTypes)
db.videoUpload = require("../model/videoUpload")(sequelize, DataTypes);
db.videoUploadContentType = require("../model/videoUploadContentType")(
  sequelize,
  DataTypes
);
// db.contenttype= require('../model/contentType')(sequelize,DataTypes)
db.emailotp = require("../model/emailOtp")(sequelize, DataTypes);
db.membershipUser = require("../model/membershipUser")(sequelize, DataTypes);
db.playlist = require("../model/playlist")(sequelize, DataTypes);
db.playlistitem = require("../model/playlistitem")(sequelize, DataTypes);
db.wishlist = require("../model/wishlist")(sequelize, DataTypes);
db.user_comments = require("../model/CommentModel")(sequelize, DataTypes);
db.user_likes = require("../model/userVideoLikeModel")(sequelize, DataTypes);
db.adCounter = require("../model/advertiseModel/adCounterModel")(sequelize, DataTypes);
db.videoAdCounter = require("../model/advertiseModel/VideoAdCounterModel")(sequelize, DataTypes);
db.signupuser_promocode_detail=require('../model/PromocodeModel/SignupUserpromodetail')(sequelize, DataTypes);
db.customer_wallet=require('../model/PromocodeModel/walletmodel')(sequelize, DataTypes);
db.bank_account_detail=require('../model/UserBankAccount/UserBankAccountModel')(sequelize, DataTypes);
db.send_money_request=require('../model/SendMoneyModel/SendMoneyModel')(sequelize, DataTypes);
db.payment_detail=require('../controllers/Paymentgetway/PaymentDetailModel')(sequelize, DataTypes);
db.reportContent = require('../model/reportContent')(sequelize,DataTypes)

// module.exports = function(sequelize, DataTypes) {
// }
db.sequelize.sync().then(() => {
  console.log("yes re-sync");
});
module.exports = db;

// cpanel mysql db password kidsflixx@123
// SSH Putty Access
// Public IP : 103.56.36.173
// Port Number : 69
// Username : ecadmin
// Password :SUWvj2ZkIU2Iz9Gd
