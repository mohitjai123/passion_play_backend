const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const AllVideoSearchFilter = require('../controllers/allVideoSearch')


router.get('/fetchAllVideoList',AllVideoSearchFilter.AllFetchVideoList);


module.exports = router;