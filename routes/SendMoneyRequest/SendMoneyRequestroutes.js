// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
// var db = require("../config/database");

var SendMoneyRequestController = require("../../controllers/SendMoneyRequest/SendMoneyRequest");
router.post("/sendmoneybank", SendMoneyRequestController.sendmoneybank);
router.get("/getwithdrawhistory/:user_id", SendMoneyRequestController.getwithdrawHistory);



module.exports = router;