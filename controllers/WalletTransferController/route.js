const express = require("express");
const router = express.Router();
// var {protect} = require('../../middleware/auth');
var controller = require("./controller");

router.post("/fundtransefer", controller.transfermoney);
router.post("/findpaymentstatus", controller.gettransferstatus);



module.exports = router;