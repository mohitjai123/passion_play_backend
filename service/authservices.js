const con = require('../config/db_config');
var db = require("../config/database");
var Signupuserpromocodedetail = db.signupuser_promocode_detail;
const jwt = require("jsonwebtoken");
const User = db.customer;
const MemberShipuser=db.membershipUser;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var ErrorResponse = require('../utils/errorResponse');
var moment = require('moment');
var MembershipServices=require('./membershipservices')
var db = require("../config/database");
var AuthServices = {
    createsignupuserpromodetail: function (req, res, next, data, user_id,membershiptable_id) {
        return new Promise(function (resolve, reject) {

            con.connect(function (err) {
                if (err) throw err;
                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(
                    `SELECT * FROM customers WHERE promoter_code=? `, [data.referpromocode],
                    function (err, result, fields) {
                        if (err) {
                            return reject({ success: false, err: err })
                            // return next(new ErrorResponse(err, 400))
                        } else {
                            console.log(result)
                            // res.json({
                            //     result:result
                            // })

                            if (result.length > 0) {
                                // if (result[0].type_property_id === '4') {
                                    if (result[0].promoter_code_user_id) {
                                        con.query(`SELECT * FROM customers WHERE id=?`, [result[0].promoter_code_user_id],
                                            function (error, schoolpromoterresult, fields) {
                                                if (error) {
                                                    return reject({ success: false, err: err })
                                                }
                                                else {
                                                    const setdata = {
                                                        user_id: user_id,
                                                        promocode: result[0].promoter_code,
                                                        promocode_userid: result[0].id,
                                                        promocode_use_status: "0",
                                                        schoole_promoter_id: schoolpromoterresult[0].id,
                                                        school_promoter_code: schoolpromoterresult[0].promoter_code,
                                                        status:"0"
                                                        // user_id: "user_id",
                                                        // promocode: "result[0].promoter_code",
                                                        // promocode_userid: "result[0].id",
                                                        // promocode_use_status: "0",
                                                        // schoole_promoter_id: "schoolpromoterresult[0].id",
                                                        // school_promoter_code: "schoolpromoterresult[0].promoter_code",
                                                        // status:"0"

                                                    }
                                                    // const apicallfun=async(data)=>{
                                                    let save_data = Signupuserpromocodedetail.create(
                                                        setdata
                                                    )
                                                        .then(response => {
                                                            // console.log(response)
                                                            con.query('UPDATE customers SET subscription_id=? WHERE id=?',[membershiptable_id,user_id],function(err,result_update,field){
                                                                if(err){
                                                                    console.log('error')
                                                                }
                                                                else{
                                                                    console.log(result_update,'subscription id update in user table')
                                                                }
                                                            })
                                                            
                                                            resolve({ success: true, result: response })
                                                        })
                                                        .catch(err => {
                                                            return reject({ success: false, err: err })
                                                        })
                                                }
                                            })
                                    }

                                // }
                                // else{
                                //     const setdata = {
                                //         user_id: user_id,
                                //         promocode: result[0].promoter_code,
                                //         promocode_userid: result[0].id,
                                //         promocode_use_status: "0",
                                //         status:"0"
                                //     }
                                //     // const apicallfun=async(data)=>{
                                //     let save_data = Signupuserpromocodedetail.create(
                                //         setdata
                                //     )
                                //         .then(response => {
                                //             // create subcriptiontable for user 
                                //             con.query('UPDATE customers SET subscription_id=? WHERE id=?',[membershiptable_id,user_id],function(err,result_update,field){
                                //                 if(err){
                                //                     console.log('error')
                                //                 }
                                //                 else{
                                //                     console.log(result_update,'subscription id update in user table')
                                //                 }
                                //             })
                                //             resolve({ success: true, result: response })
                                //         })
                                //         .catch(err => {
                                //             return reject({ success: false, err: err })
                                //         })
                                // }
                               
                            }
                            else {
                                resolve({ success: true, result: "promocode Invalid" })
                            }
                            // }
                            // apicallfun(setdata)


                        }
                    }
                );
            });
        });

    },
    createuser: function (req, res, next, data, createpromodetaildata) {
        console.log(data, createpromodetaildata)
        bcrypt.hash(data.pwd, saltRounds, async (err, hash) => {
            if (err) {
                return next(new ErrorResponse(err, 400))
            } else {
                //   console.log(hash);
                data['password'] = hash;
              

                let save_data = await User.create(
                    data
                )
                    .then((response) => {
                        let subscription_data={
                            user_id:response.id,
                            Status:'1'                                                
                        }
                            let save_subc_data= MemberShipuser.create(
                                subscription_data
                            ).then((membership_res)=>{
                                console.log(membership_res)
                                if (createpromodetaildata.referpromocode) {
                                    AuthServices.createsignupuserpromodetail(req, res, next, createpromodetaildata, response.id,membership_res.id)
                                        .then(resu => {
                                            console.log(resu)
                                            if (resu.success === true) {
                                                res.status(200).json({
                                                    success: true,
                                                    msg: "User Account Create",
                                                    result: response,
                                                    procode_status: resu.result
                                                });
        
                                            }
                                        })
                                }
                                else {
                                    res.status(200).json({
                                        success: true,
                                        msg: "User Account Create",
                                        result: response,
                                    });
                                }
                            })
                            .catch((err)=>{
                                return next(new ErrorResponse(err, 400))
                            })
                       
                       
                    })
                    .catch((err) => {
                        return next(new ErrorResponse(err, 400))
                    });
                // await data.save();
            }
        });
    },
    craeteReferlcode: function (id, type) {
        return new Promise(function (resolve, reject) {
            const payload = {
                idUser: id,
                timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                role: type
            }
            console.log(payload)
            const expiration = "20h"
            const referlcode = jwt.sign(payload, process.env.SECRET, {
                // expiresIn: expiration
            });
            if (referlcode) {
                resolve(referlcode)
                con.connect(function (err) {
                    if (err) throw err;
                    const query = "UPDATE customers SET refrelcode= ? WHERE id=?";
                    con.query(query, [referlcode, id], function (err, result, fields) {
                        if (err) {
                            return reject(err)
                        }
                        else {
                            resolve({ success: true, result: result })
                        }
                    });
                })
            }
            else {
                return reject("something Error")
            }

        });

    },
    hasingdata:function(data){
        return new Promise(function (resolve, reject) {
            bcrypt.hash(data, saltRounds, async (err, hash) => {
                if (err) {
                    reject({success:false,err:err})
                   
                } else {
                    hashdata = hash
                    resolve({success:true,hashdata:hashdata})
                }
            });
        });
    },
    updateCustmoerSubscriptionstatus:function(id){
        return new Promise(function (resolve, reject) {
            con.connect(function (err) {
                if (err) throw err;
                const query = "UPDATE customers SET subscription_status=?,sub_exp_status=? WHERE id=?";
                con.query(query, ["0","1",id], function (err, result, fields) {
                    if (err) {
                        return reject({success: false,result:err})
                    }
                    else {
                        resolve({ success: true, result: result })
                    }
                });
            })
        });
    },
    createsignupuserpromodetailafterrenew: function (data, user_id) {
        return new Promise(function (resolve, reject) {

            con.connect(function (err) {
                if (err) throw err;
                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(
                    `SELECT * FROM customers WHERE id=? `, [data.referpromocode],
                    function (err, result, fields) {
                        if (err) {
                            return reject({ success: false, err: err })
                            // return next(new ErrorResponse(err, 400))
                        } else {
                            console.log(result)
                            // res.json({
                            //     result:result
                            // })

                            if (result.length > 0) {
                                // if (result[0].type_property_id === '4') {
                                    if (result[0].promoter_code_user_id) {
                                        con.query(`SELECT * FROM customers WHERE id=?`, [result[0].promoter_code_user_id],
                                            function (error, schoolpromoterresult, fields) {
                                                if (error) {
                                                    return reject({ success: false, err: err })

                                                }
                                                else {
                                                    const setdata = {
                                                        user_id: user_id,
                                                        promocode: result[0].promoter_code,
                                                        promocode_userid: result[0].id,
                                                        promocode_use_status: "0",
                                                        schoole_promoter_id: schoolpromoterresult[0].id,
                                                        school_promoter_code: schoolpromoterresult[0].promoter_code,
                                                        status:"1"
                                                    }
                                                    // const apicallfun=async(data)=>{
                                                    let save_data = Signupuserpromocodedetail.create(
                                                        setdata
                                                    )
                                                        .then(response => {
                                                            // console.log(response)
                                                            // con.query('UPDATE customers SET subscription_id=? WHERE id=?',[membershiptable_id,user_id],function(err,result_update,field){
                                                            //     if(err){
                                                            //         console.log('error')
                                                            //     }
                                                            //     else{
                                                            //         console.log(result_update,'subscription id update in user table')
                                                            //     }
                                                            // })
                                                            
                                                            resolve({ success: true, result: response })
                                                        })
                                                        .catch(err => {
                                                            return reject({ success: false, err: err })
                                                        })
                                                }
                                            })
                                    }

                                // }
                                // else{
                                //     const setdata = {
                                //         user_id: user_id,
                                //         promocode: result[0].promoter_code,
                                //         promocode_userid: result[0].id,
                                //         promocode_use_status: "1",
                                //         status:"1"
                                //     }
                                //     // const apicallfun=async(data)=>{
                                //     let save_data = Signupuserpromocodedetail.create(
                                //         setdata
                                //     )
                                //         .then(response => {
                                //             // create subcriptiontable for user 
                                //             // con.query('UPDATE customers SET subscription_id=? WHERE id=?',[membershiptable_id,user_id],function(err,result_update,field){
                                //             //     if(err){
                                //             //         console.log('error')
                                //             //     }
                                //             //     else{
                                //             //         console.log(result_update,'subscription id update in user table')
                                //             //     }
                                //             // })
                                //             resolve({ success: true, result: response })
                                //         })
                                //         .catch(err => {
                                //             return reject({ success: false, err: err })
                                //         })
                                // }
                               
                            }
                            else {
                                resolve({ success: true, result: "promocode Invalid" })
                            }
                            // }
                            // apicallfun(setdata)


                        }
                    }
                );
            });
        });

    },
    
}
module.exports = AuthServices
