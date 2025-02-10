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
                    amount: parseInt(req.body.amount) * 100,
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
                        PaymentDetail.create(
                            { payment_getway_order_id: order.id,user_id:req.body.user_id }
                        )
                            .then(paymentcreateresponse => {
                                return res.status(200).json({
                                    success: true, order: order
                                })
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
        const url = `https://rzp_test_gqVuKr7AV8P8GP:3kYZEU0RDJz4Pn2hBIHo0C1Z@api.razorpay.com/v1/payments/${req.params.id}`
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
module.exports = {
    order, payment
}

