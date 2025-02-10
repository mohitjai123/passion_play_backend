const express = require('express');
const router = express.Router();
const shortid = require('shortid');
const Razorpay = require('razorpay')
const request = require('request');
const keys = require('../../utils/razorpayKey');
var ErrorResponse = require('../../utils/errorResponse');
var axios = require('axios');
var db = require("../../config/database");
var randomize = require('randomatic');
const PaymentDetail = db.payment_detail;
const UserWallet = db.customer_wallet;
const SendMoneyRequest = db.send_money_request;
const bank_account_detail = db.bank_account_detail;
var CircularJSON = require('circular-json')
const razorInstance = new Razorpay({
    key_id: keys.razorIdkey,
    key_secret: keys.razorIdSecret
});
var crypto = require('crypto');

const API_KEY = "058f437f-7153-4004-a73e-c339bafb1e29"
const SALT = "b498adc5ac702291cf7f50a56795e06e4cd3bb6c"
const URL = "https://pgbiz.omniware.in/v3/fundtransfer"
// return next(new ErrorResponse("Amount Field Empty", 400))
var transfermoney = (req, res) => {
    try {
        if (req.body.user_id && req.body.bank_account_id && req.body.sent_amount && req.body.account_number &&
            req.body.account_number && req.body.ifsc_code && req.body.bank_name && req.body.bank_branch) {
            UserWallet.findOne({
                where: { "user_id": req.body.user_id }
            }).then(customer_wallet => {
                const user_walletid = customer_wallet.id;
                const userBalence = customer_wallet.wallet_amount;
                if (userBalence > 0 && req.body.sent_amount > 0 && req.body.sent_amount <= userBalence) {
                    const unique = Math.floor(Date.now() / 1000)
                    const randomno = randomize('Aa0', 3)
                    const randomno1 = randomize('Aa0', 4)
                    const uniqueno = `id${unique}${randomno}${randomno1}`
                    const data = {
                        api_key: API_KEY,
                        merchant_reference_number: uniqueno,
                        amount: req.body.sent_amount,
                        hash: "",
                        transfer_type: "IMPS",
                        account_name: req.body.account_name,
                        account_number: req.body.account_number,
                        ifsc_code: req.body.ifsc_code,
                        bank_name: req.body.bank_name,
                        bank_branch: req.body.bank_branch,
                        upi_id: ""
                    }
                    console.log("data --->", data);
                    var shasum = crypto.createHash('sha512'),
                        reqData = data

                    var hash_data = SALT;
                    var keys = Object.keys(reqData),
                        i, len = keys.length;

                    keys.sort();

                    for (i = 0; i < len; i++) {
                        k = keys[i];
                        if (k != 'hash') {
                            reqData[k] = reqData[k].toString();
                            if (reqData[k].length > 0) {
                                hash_data += '|' + reqData[k];
                            }
                            else {
                                console.log('error')
                            }

                        }
                    }
                    // reqData['hash']=hash_data
                    console.log("keys -->", keys.length)
                    console.log("hash data -->", hash_data)
                    calculated_hash = shasum.update(hash_data).digest('hex').toUpperCase();
                    reqData['hash'] = calculated_hash
                    console.log("reqdata --->", reqData);
                    const str = CircularJSON.stringify(reqData);
                    const da = {
                        "hash": ''
                    }
                    axios.post('https://pgbiz.omniware.in/v3/fundtransfer', JSON.parse(CircularJSON.stringify(reqData))
                    )
                        .then(result => {
                            const resultdata = JSON.parse(CircularJSON.stringify(result))
                            if (resultdata.data.error) {
                                // new change
                                // bank_account_detail.findOne({
                                //     where: { "id": req.body.bank_account_id }
                                // })
                                //     .then(bankdetail => {
                                //         console.log(bankdetail)
                                //         const savedbdata = {
                                //             user_id: req.body.user_id,
                                //             wallet_id: user_walletid,
                                //             bank_account_id: req.body.bank_account_id,
                                //             sent_amount: req.body.sent_amount,
                                //             finalbalance: userBalence,
                                //             status: "FAILED",
                                //             merchant_reference_number: uniqueno,
                                //             transaction_id: null,
                                //             internal_id: null,
                                //             account_holder_name: bankdetail.account_holder_name,
                                //             account_no: bankdetail.account_no,
                                //             ifsc_code: bankdetail.ifsc_code,
                                //             bank_name: bankdetail.bank_name,
                                //             branchname: bankdetail.branchname
                                //         }
                                //         SendMoneyRequest.create(
                                //             savedbdata
                                //         )
                                //             .then(savedetail => {
                                //                 res.json({
                                //                     success: false,
                                //                     msg: 'error tran',
                                //                     result: resultdata.data,
                                //                     calculated_hash: calculated_hash,
                                //                     hash_data: hash_data
                                //                 })
                                //             })
                                //             .catch(err => {
                                //                 res.json({
                                //                     success: false,
                                //                     msg: 'money transfer failed & deatil not save',
                                //                     result: resultdata.data,
                                //                     savedetail: err,
                                //                     calculated_hash: calculated_hash,
                                //                     hash_data: hash_data
                                //                     // updatewalletresult: responseupdatewallet,
                                //                 })
                                //             })
                                //     })
                                //     .catch((err) => {
                                //         console.log(err)
                                //         res.json({
                                //             success: false,
                                //             msg: 'money transfer failed & wallet not update',
                                //             transferresult: err,
                                //             result: resultdata.data,
                                //             // updatewalletresult: responseupdatewallet
                                //         })
                                //     })
                                // // --

                                //balance deducted
                                const remainBalance = userBalence - req.body.sent_amount;
                                UserWallet.update(
                                    { wallet_amount: remainBalance },
                                    { where: { id: user_walletid } }
                                )
                                    .then(responseupdatewallet => {
                                        bank_account_detail.findOne({
                                            where: { "id": req.body.bank_account_id }
                                        })
                                            .then(bankdetail => {
                                                console.log(bankdetail)
                                                const savedbdata = {
                                                    user_id: req.body.user_id,
                                                    wallet_id: user_walletid,
                                                    bank_account_id: req.body.bank_account_id,
                                                    sent_amount: req.body.sent_amount,
                                                    finalbalance: remainBalance,
                                                    status: "PENDING",
                                                    merchant_reference_number: uniqueno,
                                                    transaction_id: null,
                                                    internal_id: null,
                                                    account_holder_name: bankdetail.account_holder_name,
                                                    account_no: bankdetail.account_no,
                                                    ifsc_code: bankdetail.ifsc_code,
                                                    bank_name: bankdetail.bank_name,
                                                    branchname: bankdetail.branchname
                                                }
                                                SendMoneyRequest.create(
                                                    savedbdata
                                                )
                                                    .then(savedetail => {
                                                        res.status(200).json({
                                                            success: true,
                                                            msg: 'money transfer & wallet update success',
                                                            transferresult: resultdata.data,
                                                            calculated_hash: calculated_hash,
                                                            hash_data: hash_data
                                                        })
                                                    })
                                                    .catch(err => {
                                                        res.json({
                                                            success: false,
                                                            msg: 'money transfer failed & deatil not save',
                                                            result: resultdata.data,
                                                            savedetail: err,
                                                            calculated_hash: calculated_hash,
                                                            hash_data: hash_data
                                                            // updatewalletresult: responseupdatewallet,
                                                        })
                                                    })
                                            })
                                            .catch((err) => {
                                                console.log(err)
                                                res.json({
                                                    success: false,
                                                    msg: 'money transfer failed & wallet update',
                                                    transferresult: err,
                                                    result: resultdata.data,
                                                    updatewalletresult: responseupdatewallet
                                                })
                                            })
                                    })
                                    .catch(err => {
                                        res.json({
                                            success: false,
                                            msg: 'money transfer failed & wallet not update',
                                            transferresult: err,
                                            // updatewalletresult: responseupdatewallet
                                        })
                                    })
                            }
                            else if (resultdata.data.data) {
                                console.log("omni result data -->", resultdata.data.data);
                                const remainBalance = userBalence - req.body.sent_amount;
                                UserWallet.update(
                                    { wallet_amount: remainBalance },
                                    { where: { id: user_walletid } }
                                )
                                    .then(responseupdatewallet => {
                                        bank_account_detail.findOne({
                                            where: { "id": req.body.bank_account_id }
                                        })
                                            .then(bankdetail => {
                                                console.log("--->",bankdetail)
                                                const savedbdata = {
                                                    user_id: req.body.user_id,
                                                    wallet_id: user_walletid,
                                                    bank_account_id: req.body.bank_account_id,
                                                    sent_amount: req.body.sent_amount,
                                                    finalbalance: remainBalance,
                                                    status: resultdata.data.data.status,
                                                    merchant_reference_number: resultdata.data.data.merchant_reference_number,
                                                    transaction_id: resultdata.data.data.transaction_id,
                                                    internal_id: resultdata.data.data.internal_id,
                                                    account_holder_name: bankdetail.account_holder_name,
                                                    account_no: bankdetail.account_no,
                                                    ifsc_code: bankdetail.ifsc_code,
                                                    bank_name: bankdetail.bank_name,
                                                    branchname: bankdetail.branchname
                                                }
                                                SendMoneyRequest.create(
                                                    savedbdata
                                                )
                                                    .then(savedetail => {
                                                        res.status(200).json({
                                                            success: true,
                                                            msg: 'money transfer & wallet update success',
                                                            transferresult: resultdata.data,
                                                            updatewalletresult: responseupdatewallet,
                                                            savedetail: savedetail,
                                                            hash_data: hash_data
                                                        })
                                                    })
                                                    .catch(err => {

                                                        res.status(200).json({
                                                            success: true,
                                                            msg: 'money transfer success & deatil not save',
                                                            transferresult: err,
                                                            updatewalletresult: responseupdatewallet,
                                                            savedetail: err
                                                        })
                                                    })
                                            })
                                            .catch((err) => {
                                                console.log(err)
                                                res.status(200).json({
                                                    success: true,
                                                    msg: 'money transfer success & wallet not update',
                                                    transferresult: err,
                                                    updatewalletresult: responseupdatewallet
                                                })
                                            })



                                    })
                                    .catch(err => {
                                        res.status(200).json({
                                            success: true,
                                            msg: 'money transfer success & wallet not update',
                                            transferresult: err,
                                            updatewalletresult: responseupdatewallet
                                        })
                                    })
                                // res.json({
                                //     success:true,
                                //     msg:'success tran',
                                //     result:resultdata.data
                                // })
                            }
                            // const savedbdata={
                            //     user_id:req.body.user_id,
                            //     wallet_id:req.body.wallet_id,
                            //     bank_account_id:req.body.bank_account_id,
                            //     sent_amount:req.body.sent_amount,
                            //     finalbalance:'',
                            //     status:resultdata.data.data.status
                            // }
                            // res.json({
                            //     msg: "success",
                            //     // data:calculated_hash,
                            //     result: JSON.parse(CircularJSON.stringify(result)),
                            //     hash_data: hash_data
                            // })
                        })
                        .catch(error => {
                            console.log(error)
                            // new change without wallate deduction
                            // bank_account_detail.findOne({
                            //     where: { "id": req.body.bank_account_id }
                            // })
                            //     .then(bankdetail => {
                            //         console.log(bankdetail)
                            //         const savedbdata = {
                            //             user_id: req.body.user_id,
                            //             wallet_id: user_walletid,
                            //             bank_account_id: req.body.bank_account_id,
                            //             sent_amount: req.body.sent_amount,
                            //             finalbalance: userBalence,
                            //             status: "FAILED",
                            //             merchant_reference_number: uniqueno,
                            //             transaction_id: null,
                            //             internal_id: null,
                            //             account_holder_name: bankdetail.account_holder_name,
                            //             account_no: bankdetail.account_no,
                            //             ifsc_code: bankdetail.ifsc_code,
                            //             bank_name: bankdetail.bank_name,
                            //             branchname: bankdetail.branchname
                            //         }
                            //         SendMoneyRequest.create(
                            //             savedbdata
                            //         )
                            //             .then(savedetail => {
                            //                 res.json({
                            //                     success: false,
                            //                     msg: 'error tran',
                            //                     result: error,
                            //                     calculated_hash: calculated_hash,
                            //                     hash_data: hash_data,
                            //                     datas: reqData.data
                            //                 })
                            //             })
                            //             .catch(err => {
                            //                 res.json({
                            //                     success: false,
                            //                     msg: 'money transfer failed & deatil not save',
                            //                     result: error,
                            //                     savedetail: err,
                            //                     calculated_hash: calculated_hash,
                            //                     hash_data: hash_data,
                            //                     datas: reqData.data
                            //                     // updatewalletresult: responseupdatewallet,
                            //                 })
                            //             })
                            //     })
                            //     .catch((err) => {
                            //         console.log(err)
                            //         res.json({
                            //             success: false,
                            //             msg: 'money transfer failed & wallet not update',
                            //             transferresult: err,
                            //             result: error,
                            //             datas: reqData.data
                            //             // updatewalletresult: responseupdatewallet
                            //         })
                            //     })
                            // --

                             //balance deducted
                             const remainBalance = userBalence - req.body.sent_amount;
                             UserWallet.update(
                                 { wallet_amount: remainBalance },
                                 { where: { id: user_walletid } }
                             )
                                 .then(responseupdatewallet => {
                                     bank_account_detail.findOne({
                                         where: { "id": req.body.bank_account_id }
                                     })
                                         .then(bankdetail => {
                                             console.log(bankdetail)
                                             const savedbdata = {
                                                 user_id: req.body.user_id,
                                                 wallet_id: user_walletid,
                                                 bank_account_id: req.body.bank_account_id,
                                                 sent_amount: req.body.sent_amount,
                                                 finalbalance: remainBalance,
                                                 status: "PENDING",
                                                 merchant_reference_number: uniqueno,
                                                 transaction_id: null,
                                                 internal_id: null,
                                                 account_holder_name: bankdetail.account_holder_name,
                                                 account_no: bankdetail.account_no,
                                                 ifsc_code: bankdetail.ifsc_code,
                                                 bank_name: bankdetail.bank_name,
                                                 branchname: bankdetail.branchname
                                             }
                                             SendMoneyRequest.create(
                                                 savedbdata
                                             )
                                                 .then(savedetail => {
                                                     res.status(200).json({
                                                         success: false,
                                                         msg: 'money transfer & wallet update success',
                                                         result: error,
                                                         calculated_hash: calculated_hash,
                                                         hash_data: hash_data,
                                                         datas: reqData.data
                                                     })
                                                 })
                                                 .catch(err => {
                                                     res.json({
                                                         success: false,
                                                         msg: 'money transfer failed & deatil not save',
                                                         result:error,
                                                         savedetail: err,
                                                         calculated_hash: calculated_hash,
                                                         hash_data: hash_data,
                                                         datas: reqData.data
                                                         // updatewalletresult: responseupdatewallet,
                                                     })

                                                 })
                                         })
                                         .catch((err) => {
                                             console.log(err)
                                             res.json({
                                                 success: false,
                                                 msg: 'money transfer failed & wallet update',
                                                 transferresult: err,
                                                 result: error,
                                                 datas: reqData.data,
                                                 updatewalletresult: responseupdatewallet
                                             })
                                         })

                                 })
                                 .catch(err => {
                                     res.json({
                                         success: false,
                                         msg: 'money transfer failed & wallet not update',
                                         transferresult: err,
                                         // updatewalletresult: responseupdatewallet
                                     })
                                 })

                            // res.json({
                            //     msg: "fail",
                            //     data: calculated_hash,
                            //     err: err,
                            //     datas: reqData.data
                            // })

                        })
                }
                else {
                    res.json({
                        result: "not amount"
                    })
                }

            })
                .catch(err => {
                    res.status(400).json({
                        msg: 'Wallet not found'
                    })
                    // return next(new ErrorResponse("Wallet not found", 400))
                })

        }
        else {
            res.json({
                msg: 'all field is Required'
            })
            // return next(new ErrorResponse("all field is Required", 400))
        }

        // const data={
        //     api_key:API_KEY,
        //     merchant_reference_number:"sh7388s",
        //     amount:req.body.sent_amount,
        //     hash:"",
        //     transfer_type:"IMPS",
        //     account_name:"Raju Kumar",
        //     account_number:"2244000100081143",
        //     ifsc_code:"PUNB0224400",
        //     bank_name:"PUNJAB NATIONAL BANK",
        //     bank_branch:"JALALPUR",
        //     upi_id:""
        // }
        // var shasum = crypto.createHash('sha512'),
        // reqData = data

        // var hash_data = SALT; 
        // var keys = Object.keys(reqData),
        // i, len = keys.length;

        // keys.sort();

        // for (i = 0; i < len; i++) {
        // 	k = keys[i];
        // 	if(k != 'hash'){
        // 		reqData[k] = reqData[k].toString();
        // 		if(reqData[k].length > 0 ){
        // 			hash_data += '|' + reqData[k];
        // 		}
        //         else{
        //             console.log('error')
        //         }

        // 	}
        // }
        // // reqData['hash']=hash_data
        // console.log(keys.length)

        // calculated_hash = shasum.update(hash_data).digest('hex').toUpperCase();
        // reqData['hash']=calculated_hash
        // const str = CircularJSON.stringify(reqData);
        //   const  da={
        //     "hash":''
        //   }
        // axios.post('https://pgbiz.omniware.in/v3/fundtransfer',JSON.parse(CircularJSON.stringify(reqData))
        // )
        // .then(result=>{
        //     const resultdata=JSON.parse(CircularJSON.stringify(result))
        //     const savedbdata={
        //         user_id:req.body.user_id,
        //         wallet_id:req.body.wallet_id,
        //         bank_account_id:req.body.bank_account_id,
        //         sent_amount:req.body.sent_amount,
        //         finalbalance:'',
        //         status:resultdata.data.data.status
        //     }
        //     res.json({
        //         msg:"success",
        //         // data:calculated_hash,
        //         result:JSON.parse(CircularJSON.stringify(result)),
        //         hash_data:hash_data
        //     })
        // })
        // .catch(err=>{
        //     console.log(err)
        //     res.json({
        //         msg:"fail",
        //         data:calculated_hash,
        //         err:err,
        //         datas:reqData.data
        //     })
        // })

    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            msg: err
        })
    }
}
var gettransferstatus = (req, res) => {
    try {
        const detailid = req.body.detailid;
        const data = {
            api_key: API_KEY,
            merchant_reference_number: req.body.merchant_reference_number,
            hash: ""
        }
        var shasum = crypto.createHash('sha512'),
            reqData = data

        var hash_data = SALT;
        var keys = Object.keys(reqData),
            i, len = keys.length;

        keys.sort();

        for (i = 0; i < len; i++) {
            k = keys[i];
            if (k != 'hash') {
                reqData[k] = reqData[k].toString();
                if (reqData[k].length > 0) {
                    hash_data += '|' + reqData[k];
                }
                else {
                    console.log('error')
                }

            }
        }
        // reqData['hash']=hash_data
        calculated_hash = shasum.update(hash_data).digest('hex').toUpperCase();
        reqData['hash'] = calculated_hash
        const str = CircularJSON.stringify(reqData);
        const da = {
            "hash": ''
        }
        axios.post('https://pgbiz.omniware.in/v3/fundtransferstatus', JSON.parse(CircularJSON.stringify(reqData))
        )
            .then(resultstatus => {
                const resultdata = JSON.parse(CircularJSON.stringify(resultstatus))
                console.log(resultdata.data.data.status)
                SendMoneyRequest.update(
                    { status: resultdata.data.data.status },
                    { where: { merchant_reference_number: req.body.merchant_reference_number, id: detailid } }
                )
                    .then((updateresult) => {
                        res.json({
                            msg: 'success',
                            result: resultdata.data,
                            status: resultdata.data.data.status,
                            updateresult: updateresult
                        })
                    })
                    .catch(err => {
                        res.status(400).json({
                            msg: 'failed',
                            err: err
                        })
                    })

            })
            .catch(err => {
                console.log(err)
                res.status(400).json({
                    msg: 'failed check',
                    err: err
                })
            })
    }
    catch (err) {
        res.status(500).json({
            msg: 'Something Error'
        })
    }
}
module.exports = {
    transfermoney, gettransferstatus
}
