var db = require("../../config/database");
const { Op } = require("sequelize");
var ErrorResponse = require('../../utils/errorResponse');
var mysql = require("mysql2");
const jwt = require("jsonwebtoken");
var randomize = require('randomatic');
// const {protect} = require('../../middleware/auth');
const User = db.customer;
const UserWallet=db.customer_wallet;
const MembershipUser = db.membershipUser;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
const Customer = db.customer;
var moment = require('moment');
const Uploadvideo=db.videoUpload;
const con = require('../../config/db_config');
const admin = require('firebase-admin');
const serviceAccount = require('../../ott-71056-firebase-adminsdk-3fvet-4d13155b15.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
var FindvideoDetail = async (req, res, next) => {
    try {
        const video_id=req.body.video_id;
        const category_id=req.body.category_id;
        const subcategory_id=req.body.subcategory_id;
        if(video_id && category_id && subcategory_id){
            if(category_id==="1"){
                var resultdata=[]
                Uploadvideo.findOne({
                    where:{subcategory_id:subcategory_id,id:video_id}
                })
                .then(result=>{
                    resultdata.push(result)
                    res.status(200).json({
                        success:true,msg:'success',result:resultdata
                    })
                })
                .catch(err=>{
                    return next(new ErrorResponse("Field is empty", 400))
                })
            }
            else if(category_id==="2"){
                con.connect(function (err) {
                    if (err) throw err;
                    const query='SELECT * FROM student_corner WHERE subcategory_id=? AND id=?';
                    con.query(query,[subcategory_id,video_id],function(err,result2){
                        if(err){
                            res.json({
                                msg:'Invalid Request',
                                err:err
                            })
                        }
                        else{
                            res.status(200).json({
                                success:true,
                                msg:'success',
                                result:result2
                            })
                        }
                    })
                })
            }
            else if(category_id==="3" || category_id==="5"){
                con.connect(function (err) {
                    if (err) throw err;
                    const query='SELECT * FROM admin_movie_table WHERE subcategory_id=? AND id=?';
                    con.query(query,[subcategory_id,video_id],function(err,result3){
                        if(err){
                            res.json({
                                msg:'Invalid Request',
                                err:err
                            })
                        }
                        else{
                            res.status(200).json({
                                success:true,
                                msg:'success',
                                result:result3
                            })
                        }
                    })
                })
            }
            // else if(category_id==="4"){
            //     const season_id=req.body.season_id;
            //     con.connect(function (err) {
            //         if (err) throw err;
            //         const query='SELECT * FROM admin_episode_table WHERE season_id=? AND id=?';
            //         con.query(query,[season_id,video_id],function(err,result4){
            //             if(err){
            //                 res.json({
            //                     msg:'Invalid Request',
            //                     err:err
            //                 })
            //             }
            //             else{
            //                 res.status(200).json({
            //                     success:true,
            //                     msg:'success',
            //                     result:result4
            //                 })
            //             }
            //         })
            //     })
            // }
            else{
                return next(new ErrorResponse("category not find", 400))   
            }
            
        }
        else{ 
            return next(new ErrorResponse("Field is empty", 400))  
        }
    
    } catch (err) {
        console.log(err)
        res.status(500).json({
            err: "error"
        })
    }
};
var getOrder = async(req,res)=>{
    try {
        const order_id = req.query.order_id;
        con.connect(function (err) {
            if (err) throw err;
            const query = `SELECT * FROM tbl_payment_order WHERE order_id = ?`
            con.query(query, [order_id], function (error, result) {
                if (error) {
                    res.json({
                        message: 'Invalid Request',
                        error: error,
                        success: false
                    })
                }
                else {
                    if(result[0].status == 'SUCCESS'){
                        res.json({
                            message: 'Payment already success',
                            success: true
                        })
                    }else{
                        res.json({
                            message: 'Result',
                            result: result,
                            success: true
                        })
                    }
                  
                }
            })
        })
    }
    catch (err) {
        res.json({
            message: err
        })
    }
};
var processingOrder = async(req,res)=>{
    try {
        const { order_id, txn_amount, status } = req.body;
        console.log(req.body);
        if(!order_id || !txn_amount || !status) {
            res.json({
                message: 'Missing payment details',
                success: false
            },400)
        }
       
        con.connect(function (err) {
            if (err) throw err;
            const query = `SELECT * FROM tbl_payment_order WHERE order_id = ?`
            con.query(query, [order_id], function (error, result) {
                if (error) {
                    res.json({
                        message: 'Invalid Request',
                        error: error,
                        success: false
                    })
                }
                else if(result.length>0) {
                    if(result[0].status == 'SUCCESS'){
                        res.json({
                            message: 'Order already success',
                            success: true
                        },200)
                    }else{
                        const query = `UPDATE tbl_payment_order SET amount=?,status=? WHERE order_id =?`
                        con.query(query,[txn_amount,status,order_id],  function (error1, result1) {
                            if (error1) {
                                 res.status(400).json({
                                    message: 'Invalid Request',
                                    error: error,
                                    success: false
                                })
                            }
                            else {
                                return res.json({
                                    status:200,
                                    message:"success",
                                    type:result[0].type

                                })
                            }
                        })
                    }
                   
                   
                }else{
                    res.json({
                        message: 'Order not found',
                        success: false
                    },400)
                  
                }
            })
           
        })
    }
    catch (err) {
        res.json({
            message: err
        })
    }
};

var appVersion = async(req,res)=>{
    try {
        
        con.connect(function (err) {
            if (err) throw err;
            const query = `SELECT * FROM tbl_app_versions WHERE id = ?`
            con.query(query, [1], function (error, result) {
                if (error) {
                    res.json({
                        message: 'Invalid Request',
                        error: error,
                        success: false
                    })
                }
                else {
                    res.json({
                        message: 'Result',
                        result: result,
                        success: true
                    }) 
                }
            })
        })
    }
    catch (err) {
        res.json({
            message: err
        })
    }
};

var notificationSend = async(req,res)=>{
    try {
        
        const registrationTokens = req.body.tokens;
            const message = {
            notification: {
                title: req.body.title,
                body: req.body.message,
            },
            tokens: registrationTokens,
            };
            
            admin.messaging().sendEachForMulticast(message)
        .then((response) => {
            console.log('Notification sent:', response);
            if (response.failureCount > 0) {
            const failedTokens = [];
            response.responses.forEach((resp, idx) => {
                if (!resp.success) {
                failedTokens.push(registrationTokens[idx]);
                }
            });
            console.log('List of tokens that caused failures:', failedTokens); 
            }
            return res.send({message:'Notification',data:response});
        })
        .catch((error) => {
            console.error('Error sending notification:', error);
        
        });
    }
    catch (err) {
        res.json({
            message: err
        })
    }
};

module.exports = {
    FindvideoDetail,
    getOrder,
    processingOrder,
    appVersion,
    notificationSend
}