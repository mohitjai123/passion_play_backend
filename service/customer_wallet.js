const con = require('../config/db_config');
var db = require("../config/database");
var CustomerWallet = db.customer_wallet;
const jwt = require("jsonwebtoken");
const User = db.customer;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var ErrorResponse = require('../utils/errorResponse');
var moment = require('moment');

var db = require("../config/database");
// const Customer = db.customer;
var customerWalletServices = {

    walletaddCreate: function (id, amounts) {
        return new Promise(function (resolve, reject) {
            con.connect(function (err) {
                if (err) throw err;
                const query = "SELECT * FROM customer_wallets  WHERE user_id=?";
                con.query(query, [id], function (err, result, fields) {
                    if (err) {
                        return reject({ success: false, result: err })
                    }
                    else {
                        // console.log(result)
                        if (result.length > 0) {
                            const amount = result[0].wallet_amount + amounts

                            const query1 = `UPDATE customer_wallets SET wallet_amount=?  WHERE user_id=?`;
                            con.query(query1, [amount, id], function (err1, result1, fields) {
                                if (err1) {
                                    // console.log(err1)
                                    return reject({ success: false, result: err1 })
                                }
                                else {
                                    // console.log(result1)
                                    resolve({ success: true, result: result1 })
                                }
                            })
                        }
                        else {
                            const createtable = CustomerWallet.create({
                                user_id: id, wallet_amount: amounts

                            })
                                .then(response => {
                                    resolve({ success: true, result: response })
                                })
                                .catch(err => {
                                    return reject({ success: false, result: err })
                                })
                        }
                    }
                });
            })


        });

    },
    walletupdate: function (id, amounts) {
        return new Promise(function (resolve, reject) {
            con.connect(function (err) {
                if (err) {
                    return reject({ success: false, result: err })
                }
                else {
                    // console.log(result)
                    const amount = result[0].wallet_amount - amounts
                    const query1 = `UPDATE customer_wallets SET wallet_amount=?  WHERE user_id=?`;
                    con.query(query1, [amount, id], function (err1, result1, fields) {
                        if (err1) {
                            // console.log(err1)
                            return reject({ success: false, result: err1 })
                        }
                        else {
                            // console.log(result1)
                            resolve({ success: true, result: result1 })
                        }
                    })


                }
            })


        });

    }
}
module.exports = customerWalletServices;