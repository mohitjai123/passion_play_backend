// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
var {protect} = require('../../middleware/auth');
var findvideoController = require("./findvideoController");

router.post("/findvideodetail", findvideoController.FindvideoDetail);
router.get("/get-order", findvideoController.getOrder);
router.post("/processing-order", findvideoController.processingOrder);
router.get("/app-version", findvideoController.appVersion);
router.post("/notification-send", findvideoController.notificationSend);





module.exports = router;