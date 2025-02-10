const nodemailer = require("nodemailer");
const { generate } = require("shortid");
const shortid = require('shortid');
var db = require('../config/database')
var randomize = require('randomatic');
var axios = require('axios');
const smtpTransport = require('nodemailer-smtp-transport');
const EmailOtp = db.emailotp;
const Customer = db.customer;
const video_type = require('../config/video_type_config');


var AllFetchVideo_type_list=async(req,res)=>{
    try{
        const data=video_type;
        if(data){
            res.send({
                Status:'Success',
                msg:'List Find Success',
                data:data
            })
        }
        else{
            res.send({
                Status:'Failed',
                msg:'Invalid Request',
            })
        }
    }
    catch(err){
        res.send({
            Status:'Failed',
            msg:'Invalid Request',
        })
    }
}

module.exports = {
    AllFetchVideo_type_list
}