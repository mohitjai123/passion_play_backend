const con = require('../../config/db_config');
var db = require("../../config/database");
var Signupuserpromocodedetail = db.signupuser_promocode_detail;
const jwt = require("jsonwebtoken");
const User = db.customer;
var ErrorResponse = require('../../utils/errorResponse');
var bcrypt = require("bcryptjs");
const MemberShipuser = db.membershipUser;
const saltRounds = 10;


const CreateUser = async (data) => {
    return new Promise(function (resolve, reject) {
        bcrypt.hash(data.pwd, saltRounds, async (err, hash) => {
            if (err) {
                return reject({ result: 'error', success: false })
            }
            else {
                data['password'] = hash;
                let save_data = await User.create(
                    data
                ).then(result => {
                    return resolve({ result: result, success: true })
                })
                    .catch(err => {
                        return reject({ result: err, success: false })
                    })
            }
        })

    })


}
const createMembershipTable = async (id) => {
    return new Promise(function (resolve, reject) {
        let subscription_data = {
            user_id: id,
            Status: '0'
        }
        let save_data = MemberShipuser.create(
            subscription_data
        ).then(result => {
            return resolve({ result: result, success: true })
        })
            .catch(err => {
                return reject({ result: err, success: false })
            })
    })

}
const CreateSignUpCreatePromoDetail = async (data, user_id, membershiptable_id) => {
    return new Promise(function (resolve, reject) {
        con.connect(function (err) {
            if (err) throw err;
            con.query(
                `SELECT * FROM customers WHERE promoter_code=? `, [data.referpromocode],
                function (err, result, fields) {
                    if (err) {
                        return reject({ success: false, err: "error" })
                        // return next(new ErrorResponse(err, 400))
                    } else {
                        if (result.length > 0) {
                            // if (result[0].type_property_id === '4') {
                            if (result[0].promoter_code_user_id) {
                                con.query(`SELECT * FROM customers WHERE id=?`, [result[0].promoter_code_user_id],
                                    function (error, schoolpromoterresult, fields) {
                                        if (error) {
                                            return reject({ success: false, err: err })
                                        }
                                        else {
                                            if (schoolpromoterresult.length === 0) {
                                                const setdata = {
                                                    user_id: user_id,
                                                    promocode: result[0].promoter_code,
                                                    promocode_userid: result[0].id,
                                                    promocode_use_status: "0",
                                                    schoole_promoter_id: schoolpromoterresult.length>0? schoolpromoterresult[0].id:"",
                                                    school_promoter_code: schoolpromoterresult.length>0? schoolpromoterresult[0].promoter_code:"",
                                                    status: "1"
                                                }
                                                // const apicallfun=async(data)=>{
                                                let save_data = Signupuserpromocodedetail.create(
                                                    setdata
                                                )
                                                    .then(response => {
                                                        console.log(response)
                                                        con.query('UPDATE customers SET subscription_id=? WHERE id=?', [membershiptable_id, user_id], function (err, result_update, field) {
                                                            if (err) {
                                                                console.log('not update customer')
                                                                return reject({ msg: err, success: false })
                                                            }
                                                            else {
                                                                console.log(result_update, 'subscription id update in user table')
                                                                return resolve({ msg: 'Success update subcription id', success: true })
                                                            }
                                                        })

                                                    })
                                                    .catch(err => {
                                                        console.log('not create signpromo detail')
                                                        return reject({ msg: err, success: false })
                                                    })
                                            }
                                            else {
                                                console.log('setdata', schoolpromoterresult)
                                                const setdata = {
                                                    user_id: user_id,
                                                    promocode: result[0].promoter_code,
                                                    promocode_userid: result[0].id,
                                                    promocode_use_status: "0",
                                                    schoole_promoter_id: schoolpromoterresult[0].id,
                                                    school_promoter_code: schoolpromoterresult[0].promoter_code,
                                                    status: "1"
                                                }
                                                // const apicallfun=async(data)=>{
                                                let save_data = Signupuserpromocodedetail.create(
                                                    setdata
                                                )
                                                    .then(response => {
                                                        console.log(response)
                                                        con.query('UPDATE customers SET subscription_id=? WHERE id=?', [membershiptable_id, user_id], function (err, result_update, field) {
                                                            if (err) {
                                                                console.log('not update customer')
                                                                return reject({ msg: err, success: false })
                                                            }
                                                            else {
                                                                console.log(result_update, 'subscription id update in user table')
                                                                return resolve({ msg: 'Success update subcription id', success: true })
                                                            }
                                                        })

                                                    })
                                                    .catch(err => {
                                                        console.log('not create signpromo detail')
                                                        return reject({ msg: err, success: false })
                                                    })
                                            }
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
                            //                     console.log(err)
                            //                     return reject({msg:err,success:false})
                            //                 }
                            //                 else{
                            //                     console.log(result_update,'subscription id update in user table')
                            //                     return resolve({msg:'Success update subcription id',success:true})

                            //                 }
                            //             })
                            //         })
                            //         .catch(err => {
                            //             console.log(err)

                            //             return reject({msg:err,success:false})
                            //         })
                            // }

                        }
                        else {
                            return reject({ msg: err, success: false })
                        }
                    }
                }
            );
        });

    })
}

module.exports = {
    CreateUser, createMembershipTable, CreateSignUpCreatePromoDetail
}
