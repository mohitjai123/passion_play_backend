const express = require('express');
const router = express.Router();
const shortid = require('shortid');
const Razorpay = require('razorpay')
const request = require('request');
const keys = require('../../utils/razorpayKey');
var ErrorResponse = require('../../utils/errorResponse');
var db = require("../../config/database");
const PaymentDetail = db.payment_detail;
const razorInstance = new Razorpay({
    key_id: keys.razorIdkey,
    key_secret: keys.razorIdSecret
});
const con = require('../../config/db_config');

var order =  (req, res) => {
    try {
        console.log("client amount request --->>",req.body.amount,"---->>",req.body);
        if (!req.body.amount || !req.body.code || !req.body.user_id  ) {
            console.log('empty')
            return next(new ErrorResponse("Amount Field Empty", 400))
        }
        else {
            if (req.body.code === '1') {
                const options = {
                    amount: parseFloat(req.body.amount) * 100,
                    currency: "INR",
                    receipt: 'receipt#1',
                    payment_capture: 0,
                };
                razorInstance.orders.create(options, (error, order) => {
                    if (error) {
                        console.log(error)
                        res.status(400).json({
                            success: false,
                            msg: 'order not created!',
                        })
                        // return next(new ErrorResponse(error, 400))
                    } else {
                        // PaymentDetail.create(
                        //     { payment_getway_order_id: order.id,user_id:req.body.user_id }
                        // )
                        //     .then(paymentcreateresponse => {
                        //         return res.status(200).json({
                        //             success: true, order: order
                        //         })
                        //     })
                        //     .catch(err => {
                        //         res.status(400).json({
                        //             success: false,
                        //             msg: 'Paymentdetail not created!',
                        //         })
                        //     })

                         PaymentDetail.create(
                            { payment_getway_order_id: order.id,user_id:req.body.user_id }
                        )
                            .then(paymentcreateresponse => {
                               const query = `SELECT * FROM customers WHERE id=?`
                                con.query(query, [req.body.user_id], function (err, result) {
                                    if (err) {
                                        res.status(404).send({
                                            msg: 'Invalid Request',
                                            err: err
                                        })
                                    }
                                    else {
                                        if (result.length > 0) {
                                            var type1 = '';
                                            if(req.body.type)
                                            {
                                               type1  = req.body.type;
                                            }else
                                            {
                                               type1 = '';
                                            }
                                            const query4 = `INSERT INTO tbl_payment_order (order_id,amount,firstname,phone,email,status,user_id,payment_mode,type)
                                            VALUES ('${order.id}','${parseFloat(req.body.amount) * 1}','${result[0].name}','${result[0].mobileno}','${result[0].email}','Pending','${req.body.user_id}','2','${type1}')`;
                                            con.query(query4,function (err, result3, fields) {
                                            if (err) {
                                            return  res.json({
                                                    message: 'Invalid Request',
                                                    error: err,
                                                    success: false
                                                    })
                                                }
                                            else {
                                                return res.status(200).json({
                                                    success: true, order: order
                                                })
                                            }
                                            })
                                        }
                                        else {
                                           return res.status(200).send({
                                                msg: 'Detail Not Found',
                                                result: result
                                            })
                                        }
                
                                    }
                                });
                                   
                               
                            })
                            .catch(err => {
                                res.status(400).json({
                                    success: false,
                                    msg: 'Paymentdetail not created!',
                                })
                            })

                    }
                })
            }
            else {
                const options = {
                    amount: parseInt(req.body.amount) * 100,
                    currency: "USD",
                    receipt: 'receipt#1',
                    payment_capture: 0,
                };
                razorInstance.orders.create(options, (error, order) => {
                    if (error) {
                        return next(new ErrorResponse(error, 400))
                    } else {
                        return res.status(200).json({
                            success: true, order: order
                        })
                    }
                })
            }
        }
    } catch (err) {
        next(err)
    }
}
var payment = async (req, res) => {

    // console.log(req.params.id)
    try {
        const url = `https://rzp_test_gqVuKr7AV8P8GP:4zTrr6cQ7mM6CifrS2dKn4xu@api.razorpay.com/v1/payments/${req.params.id}`
        request(url, function (error, response, body) {
            if (error) {
                return next(new ErrorResponse(error, 400))
            }
            return res.status(200).json(
                {
                    success: true,
                    body: JSON.parse(body)
                }
            )
        })
    }
    catch (err) {
        next(err)
    }
};
// var fetchorder = async (req, res) => {
//     try {
//         var payment_id;
//         // var instance = new Razorpay({ key_id: 'rzp_test_NTUApKhP60iVPN', key_secret: 'zh0cp6wWN1fnH2yrks88YVSA' })
//         var instance = new Razorpay({ key_id: 'rzp_test_B0oiNdU0kYiui2', key_secret: '4yThpcocKaLphHb5HTxMsDjq' })

//         instance.orders.fetchPayments(req.params.id)
//             .then(rese => {
//                 if(rese.length>0){
//                     payment_id=rese.items[0].id
                    
//                 }
//                 res.json({
//                     result: rese
//                 })
//             })
//             .catch(err => {
//                 res.json({
//                     err: err
//                 })
//             })
//     }
//     catch (err) {
//         next(err)
//     }
// }

var getMemberShipDetails = async(req,res)=>{
    try {
        const userid = req.body.user_id;
        const orderid = req.body.order_id;
        con.connect(function (err) {
            if (err) throw err;
            const query = `SELECT * FROM membershipusers WHERE user_id = ? ORDER BY id DESC`
            con.query(query, [userid], function (error, result) {
                if (error) {
                    res.json({
                        message: 'Invalid Request',
                        error: error,
                        success: false
                    })
                }
                else {
                        const query1 = "SELECT * FROM tbl_payment_order WHERE order_id = ? ORDER BY id DESC"
                        con.query(query1, [orderid], function (error1, result1){
                                if(error1) {
                                    res.json({
                                        message: 'Invalid Request',
                                        error: error,
                                        success: false
                                    })
                                }
                                else
                                {
                                
                                res.json({
                                message: 'Result',
                                result: {
                                    membershipDetails: result,
                                    paymentDetails: result1
                                },
                                success: true
                        })
                                }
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
module.exports = {
    order, payment,getMemberShipDetails
}

