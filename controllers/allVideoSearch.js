const nodemailer = require("nodemailer");
const { generate } = require("shortid");
const shortid = require('shortid');
var db = require('../config/database')
var randomize = require('randomatic');
var axios = require('axios');
const smtpTransport = require('nodemailer-smtp-transport');
const EmailOtp = db.emailotp;
const Customer = db.customer;
const con = require('../config/db_config');


var AllFetchVideoList=async(req,res)=>{
    try{
        con.connect(function (err) {
            if (err) throw err;
            const query='SELECT  a.id,a.category_id,a.subcategory_id, a.image_path FROM  admin_movie_table as a where status=?';
            con.query(query,['1'],function(err,result){
                if(err){
                    res.json({
                        msg:'Invalid Request',
                        err:err
                    })
                }
                else{
                    const query1='SELECT  a.id,a.category_id,a.subcategory_id, a.image_path FROM  admin_show_table as a WHERE status=?'
                    con.query(query1,["1"],function(err1,result1){
                    if(err1){
                        res.json({
                            msg:'Invalid Request',
                            err:err1
                        })
                    }
                    else{
                        const newresult=result.concat(result1)
                        const query2='SELECT  a.id,a.category_id,a.subcategory_id, a.image_path FROM  videoUploads as a WHERE status=?'
                        con.query(query2,["1"],function(err2,result2){
                            if(err1){
                                res.json({
                                    msg:'Invalid Request',
                                    err:err2
                                })
                            }
                            else{
                                res.json({
                                    msg:'List Find Success',
                                    result:newresult.concat(result2)
                                })
                            }
                        })
                        
                        
                    }
                    })
                   
                }
            })
        })
    }
    catch(err){
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}

module.exports = {
    AllFetchVideoList
}