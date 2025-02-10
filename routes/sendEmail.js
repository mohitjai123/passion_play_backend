const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const SendEamilController = require('../controllers/sendEmail')


router.post('/sendotpemail',SendEamilController.sendEmail);
router.post('/sendotpemailforapp',SendEamilController.sendEmailForMobileapp);
router.post('/sendotpemailforgetPassword',SendEamilController.sendForgetPasswordsendemail);
router.post('/findotp',SendEamilController.findotpemail);
router.post('/findemailandsendotp',SendEamilController.findEmailandSendOtp);
router.post('/findaccount',SendEamilController.findaccount)

module.exports = router;