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




module.exports = {
    FindvideoDetail
}