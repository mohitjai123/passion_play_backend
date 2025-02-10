var db = require("../../config/database");
var ErrorResponse = require('../../utils/errorResponse');
var SendMoneyRequest = db.send_money_request;
var bcrypt = require("bcryptjs");
const AuthServices = require('../../service/authservices');
const con = require('../../config/db_config');
const saltRounds = 10;


var sendmoneybank = async (req, res, next) => {
    try {
        const user_id = req.body.user_id;
        const amount = req.body.amount;
        const bank_account_id = req.body.bank_account_id;

        if (user_id && amount && bank_account_id) {
            con.connect(function (err) {
                if (err) throw err;
                const query = "SELECT * FROM bank_account_details where user_id=? AND id=?";
                con.query(query, [user_id, bank_account_id], function (err, result, fields) {
                    if (err) {
                        return next(new ErrorResponse(err, 400))
                    }
                    else {
                        if (result.length > 0) {
                            con.query('SELECT * FROM customer_wallets WHERE user_id=?', [user_id], function (errors, walletresult, fields) {
                                if (errors) {
                                    return next(new ErrorResponse(errors, 400))
                                }
                                else {
                                    if (walletresult.length > 0) {
                                        if (amount <= walletresult[0].wallet_amount && amount>0) {
                                            const bankaccountdetail = result;
                                            const wallet_detail = walletresult;
                                            const userwalletbal = walletresult[0].wallet_amount;
                                            const finaluserbal = userwalletbal - amount;
                                            const sendamount = amount;
                                            const query1 = `UPDATE customer_wallets SET wallet_amount=?  WHERE user_id=?`;
                                            con.query(query1, [finaluserbal, user_id], function (err1, updatewallet, fields) {
                                                if (err1) {
                                                    // console.log(err1)
                                                    return next(new ErrorResponse(err1, 400))
                                                }
                                                else {
                                                    const callfunction = async () => {
                                                        const createdata = {
                                                            user_id: user_id,
                                                            wallet_id: walletresult[0].id,
                                                            bank_account_id: bankaccountdetail[0].id,
                                                            sent_amount: sendamount,
                                                            finalbalance: finaluserbal,
                                                            status: 'Initiated',
                                                            account_holder_name:bankaccountdetail[0].account_holder_name,
                                                            account_no:bankaccountdetail[0].account_no,
                                                            ifsc_code:bankaccountdetail[0].ifsc_code,
                                                            bank_name:bankaccountdetail[0].bank_name,
                                                            branchname:bankaccountdetail[0].branchname
                                                        }
                                                        let save_data = await SendMoneyRequest.create(
                                                            createdata
                                                        )
                                                            .then(response => {
                                                                console.log(response)
                                                                res.status(200).json({
                                                                    success: true,
                                                                    msg: 'send Money Request Success',
                                                                    result: response
                                                                })
                                                            })
                                                            .catch(err => {
                                                                return next(new ErrorResponse(err, 400))
                                                            })
                                                    }
                                                    callfunction()
                                                }
                                            })
                                        }
                                        else{
                                            return next(new ErrorResponse('Enter Valid Amount', 400))
                                        }

                                    }
                                    else {
                                        return next(new ErrorResponse('Wallet Empty', 400))
                                    }
                                }
                            })

                            // res.status(200).json({
                            //     success: true,
                            //     msg: 'list find success',
                            //     result: result
                            // })
                        }
                        else {
                            return next(new ErrorResponse('Bank Detail Not Found', 400))
                        }

                    }
                });
            })

        }
        else {
            return next(new ErrorResponse("all field is required", 400))
        }

    }
    catch (err) {
        next(err)
    }
};
var getwithdrawHistory = async (req, res, next) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // const query = `SELECT smr.id,smr.user_id,smr.sent_amount,smr.finalbalance,smr.merchant_reference_number,smr.internal_id,smr.status,smr.wallet_id,smr.bank_account_id,smr.created_at,bad.account_holder_name,bad.account_no,bad.bank_name FROM send_money_requests smr INNER JOIN bank_account_details bad on (smr.bank_account_id=bad.id)`;
            const query = "SELECT * FROM send_money_requests where user_id=?";
            con.query(query, [req.params.user_id], function (err, result, fields) {
                if (err) {
                    return next(new ErrorResponse(err, 400))
                }
                else {
                    res.status(200).json({
                        success: true,
                        msg: 'list find success',
                        result: result
                    })
                }
            });
        })
    }
    catch (err) {
        next(err)
    }
}


module.exports = {
    sendmoneybank, getwithdrawHistory
}
