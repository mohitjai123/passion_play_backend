const Users = require("../model/users");
// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
var db = require("../config/database");
var BankaccountDetailcontroller=require('../controllers/UserBankAccount');
var {protect} = require('../middleware/auth');
var SignupController = require("../controllers/signupUser");
router.post("/createsignupuser", SignupController.addUser);
router.post("/login", SignupController.loginUser);
router.post("/finduserdetail/:id", SignupController.finduser);
router.post("/updateUserDetail", SignupController.updateuserDetail);
router.post("/updateUserPassword", SignupController.updateUserPassword);
router.post("/find_user_email", SignupController.finduserByemailid);
router.post("/addwallet", SignupController.walletadd);
router.get("/usertypelist", SignupController.GetUserTypeList);
router.get("/findpromocode/:type_property_id/:code",SignupController.findpromocode);
router.get("/finduserwithsubscription/:id", SignupController.finduserwithsubscriptionlist);
router.get("/choosepackage/:user_id/:type_id", SignupController.choosePackage);
router.get("/commisiondetail/:id/:type_id", SignupController.findUserPromoCodeDetail);
router.post("/buypack", SignupController.buypack);
router.post("/loginwithoutpassword", SignupController.loginUserwithoutPassword);
router.get("/fetchEarningHistory/:user_id",SignupController.FetchEarningHistory);
router.post("/fetchsubearninghistory",SignupController.FetchSubEarningHistory);
router.post("/addbankdetail",BankaccountDetailcontroller.AddAccountDetail);
router.get("/getuserbanklist/:user_id",BankaccountDetailcontroller.getUserBankList);
router.get("/deletebank/:id",BankaccountDetailcontroller.DeleteAccountDetailTable);
router.post("/editbank_detail",BankaccountDetailcontroller.EditAccountDetail);
router.post("/checkmembershipexpiery",SignupController.CheckMembershipexpiry);
router.post("/create_promodetailBy_raferlcode",SignupController.Createsignupuser_promocode_details);
router.post("/renew_buy_pack",SignupController.RenewBuyPack);
router.post("/paymentupdatestatus",SignupController.updatebyupack);
router.get("/findpromovideo",SignupController.findpromoVideoLink);



// find user and this subscriptionplan
// router.post("/findmembershipuser", SignupController.findMemberShipUser);
// router.post('/addcategory',async(req,res)=>{
//   try{
//     console.log(req.body)
//     let data=await Category.create({
//       description:req.body.description,
//       status:req.body.status,
//   })
//   await data.save();
//     res.json({
//       msg:'add category'
//     })
//   }
//   catch(err){
//     console.log(err)
//     res.json({
//       msg:'something error'
//     })
//   }
// })

// router.post('/addsubcategory',async(req,res)=>{
//   try{
//     let data=await SubCategory.create({
//       category_id:req.body.category_id,
//       description:req.body.description,
//       status:req.body.status,
//       contentypes:req.body.contentypes
//   })
//   await data.save();
//     res.json({
//       msg:'add subcategory'
//     })
//   }
//   catch(err){
//     console.log(err)
//     res.json({
//       msg:'something error'
//     })
//   }
// })
// router.get('/testapi', function(req, res, next) {
//   res.send({
//     msg:'test api '
//   })
// });

module.exports = router;