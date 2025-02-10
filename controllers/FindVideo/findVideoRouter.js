// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
var {protect} = require('../../middleware/auth');
var findvideoController = require("./findvideoController");

router.post("/findvideodetail", findvideoController.FindvideoDetail);





module.exports = router;