const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const AllFetchVideo_type_controller = require('../controllers/HomePage_Video_type_crousel')


router.get('/HomePagevideoTypeConfig',AllFetchVideo_type_controller.AllFetchVideo_type_list);

module.exports = router;