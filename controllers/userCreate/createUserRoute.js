// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
var {protect} = require('../../middleware/auth');
var CreateUsercontroller = require("./userCreate");

router.post("/createuser", CreateUsercontroller.addUser);
router.post("/loginuser", CreateUsercontroller.loginUser);
router.post("/checkuser", CreateUsercontroller.CheckMembershipexpiry);
router.get("/finduserwallet/:user_id", CreateUsercontroller.findUserWalletAmount);
router.get("/flag", CreateUsercontroller.flagStatus);




module.exports = router;