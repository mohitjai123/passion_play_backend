const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const getcategoryVideoList = require('../controllers/categoryvideoListController');

router.get('/categoryvideoList/:category_id',getcategoryVideoList.getcategoryVideoList);

module.exports = router;
