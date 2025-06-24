// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
// var {protect} = require('../../middleware/auth');
var paymentgetwayController = require("./paymentgetwaycontroller");

router.post("/order", paymentgetwayController.order);
router.get("/payments/:id",paymentgetwayController.payment);
// router.get("/paymentsDetail/:id",paymentgetwayController.fetchorder);
router.post("/membershipUsers",paymentgetwayController.getMemberShipDetails);


module.exports = router;