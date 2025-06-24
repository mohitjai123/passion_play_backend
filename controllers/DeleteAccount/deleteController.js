
const con = require('../../config/db_config');
var db = require('../../config/database')
const axios = require('axios');
const Customer = db.customer;
const MeetGreat = db.meetgreat;
const { Op } = require("sequelize");
require('dotenv').config();
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var updateAccount = async (req, res) => {
    try {
       const {
        user_id,
        password
       } = req.body

       con.connect(function (err) {
        if (err) throw err;

                    const query = `SELECT * FROM customers WHERE id = ?` 
                    con.query(query, [user_id], function (error, result) {
                    if (error) {
                        res.json({
                            message: 'Invalid Request',
                            error: error,
                            success: false
                        })
                    }
                    else {
                      
                        if(result.length)
                        {
                                var pass_string = req.body.password;
                                var pass_hash =result[0].password;
                                var email =result[0].email+'_update';
                                var phone =result[0].mobileno+'_update';
                                bcrypt.compare(pass_string, pass_hash, (err, valid) => {
                                    if (valid === true) {
                                        bcrypt.hash(req.body.password, saltRounds, async (err, hash) => {
                                            if (err) {
                                                res.json({
                                                    message: err,
                                                   
                                                })
                                            } else {
                                                  
                                                // return res.send({status:"su"})
                                                const query = `UPDATE customers SET email=?,mobileno=?  WHERE id=?` 
                                                con.query(query, [email,phone,user_id], function (error, result) {
                                                    if (error) {
                                                        res.json({
                                                            message: 'Invalid Request',
                                                            error: error,
                                                            success: false
                                                        })
                                                    }
                                                    else {
                                                        res.json({
                                                            message: 'Account Deleted',
                                                            success: true
                                                        })
                                                    }
                                                })
                                            }
                                        });
                                    } else {
                                        res.json({
                                            message: 'Password Incorrect',
                                        })
                                    }
                                  });
                          
                        }
                        else{
                            res.json({
                                message: 'Unauthrized',
                               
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
}

module.exports = {
    updateAccount
}