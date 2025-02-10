// const Category = require('../model/videocategory')
const express = require("express");
const router = express.Router();
// var db = require("../config/database");

var AdvertiseController = require("../../controllers/AdvertiseController/AdvertiseController");
router.post("/getvideoadd", AdvertiseController.fetchad);
router.get("/getxmlfile/:addid", AdvertiseController.videoadvertiseList);
router.post("/saveadusercounter", AdvertiseController.saveadcounter);
router.post("/savevideoadusercounter", AdvertiseController.saveVideocounter);
router.get("/getaddxmlfile", AdvertiseController.getvideoxmlfile);

module.exports = router;