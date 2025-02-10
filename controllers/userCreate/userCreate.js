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
var UserCreate = require('./userCreateservice');
var MembershipServices = require('../../service/membershipservices')


var addUser = async (req, res, next) => {
    try {
        console.log(req.body)
        const typeproperty_id = req.body.typeproperty_id;
        const referpromocode = req.body.referpromocode;

        if (typeproperty_id === "1") {
            const createpromodetaildata = {
                referpromocode: referpromocode,
            }
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                device_token:req.body.device_token,
                promoter_code_user_id: req.body.promoter_code_user_id
            }
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    const membershipUserDetails ={
                        user_id:callapi.result.id,
                        status:0
                    }
                    MembershipUser.create(membershipUserDetails);
                    res.status(200).json({
                        success: true,
                        msg: "User Account Create",
                        result: callapi.result,
                    });
                    // const callfun1 = async () => {
                    //     const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                    //     if (callmembership.success === true) {
                    //         console.log('create membership table')
                    //         const fun2 = async () => {
                    //             const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                    //             if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                    //                 res.status(200).json({
                    //                     success: true,
                    //                     msg: "User Account Create",
                    //                     result: callapi.result,
                    //                 });
                    //             }
                    //             else {
                    //                 return next(new ErrorResponse("update customer table failed", 400))
                    //             }
                    //         }
                    //         fun2()

                    //     }
                    //     else {
                    //         return next(new ErrorResponse("membershiptable not create", 400))
                    //     }
                    // }
                    // callfun1()

                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }

        }
        else if (typeproperty_id === '2') {
            // console.log('2')
           // ${req.body.name.replace(/ /g, '-')}
            const promoter_code = `PC-${randomize('Aa0',8)}`;
            const referpromocode = req.body.referpromocode;
            const createpromodetaildata = {
                referpromocode: referpromocode,
            }
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                promoter_code: promoter_code,
                device_token:req.body.device_token,
                promoter_code_user_id: req.body.promoter_code_user_id
            }

            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                // const callapi = await UserCreate.CreateUser(data)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    res.status(200).json({
                        success: true,
                        msg: "User Account Create",
                        result: callapi.result,
                    });
                    // const callfun1 = async () => {
                    //     const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                    //     if (callmembership.success === true) {
                    //         console.log('create membership table')
                    //         const fun2 = async () => {
                    //             const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                    //             if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                    //                 res.status(200).json({
                    //                     success: true,
                    //                     msg: "User Account Create",
                    //                     result: callapi.result,
                    //                 });
                    //             }
                    //             else {
                    //                 return next(new ErrorResponse("update customer table failed", 400))
                    //             }
                    //         }
                    //         fun2()

                    //     }
                    //     else {
                    //         return next(new ErrorResponse("membershiptable not create", 400))
                    //     }
                    // }
                    // callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else if (typeproperty_id === '3') {
            const createpromodetaildata = {
                referpromocode: referpromocode,

            }
            console.log('3')
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                device_token:req.body.device_token,
                promoter_code_user_id: req.body.promoter_code_user_id

            }
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                console.log(req.body);
                // const callapi = await UserCreate.CreateUser(data)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    res.status(200).json({
                        success: true,
                        msg: "User Account Create",
                        result: callapi.result,
                    });
                    // const callfun1 = async () => {
                    //     const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                    //     if (callmembership.success === true) {
                    //         console.log('create membership table')
                    //         const fun2 = async () => {
                    //             const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                    //             if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                    //                 res.status(200).json({
                    //                     success: true,
                    //                     msg: "User Account Create",
                    //                     result: callapi.result,
                    //                 });
                    //             }
                    //             else {
                    //                 return next(new ErrorResponse("update customer table failed", 400))
                    //             }
                    //         }
                    //         fun2()

                    //     }
                    //     else {
                    //         return next(new ErrorResponse("membershiptable not create", 400))
                    //     }
                    // }
                    // callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else if (typeproperty_id === '4') {
            const createpromodetaildata = {
                referpromocode: referpromocode,

            }
            const promoter_code = `SC-${randomize('Aa0',8)}`;

            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                type_property_id: typeproperty_id,
                promoter_code: promoter_code,
                desigination_school_person: req.body.desigination_school_person,
                city: req.body.city,
                state: req.body.state,
                pincode: req.body.pincode,
                device_token:req.body.device_token,
                promoter_code_user_id: req.body.promoter_code_user_id
                // refrelcode:req.body.refrelcode
            }
            console.log(data)
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id && data.desigination_school_person && data.city &&
                data.state && data.pincode
            ) {
                console.log(req.body);
                // const callapi = await UserCreate.CreateUser(data)
                // console.log(callapi)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    res.status(200).json({
                        success: true,
                        msg: "User Account Create",
                        result: callapi.result,
                    });
                    // const callfun1 = async () => {
                    //     const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                    //     if (callmembership.success === true) {
                    //         console.log('create membership table')
                    //         const fun2 = async () => {
                    //             const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                    //             if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                    //                 res.status(200).json({
                    //                     success: true,
                    //                     msg: "User Account Create",
                    //                     result: callapi.result,
                    //                 });
                    //             }
                    //             else {
                    //                 return next(new ErrorResponse("update customer table failed", 400))
                    //             }
                    //         }
                    //         fun2()

                    //     }
                    //     else {
                    //         return next(new ErrorResponse("membershiptable not create", 400))
                    //     }
                    // }
                    // callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else {
            return next(new ErrorResponse("Something Error", 400))
        }
    } catch (err) {
        // next(err)
        res.status(500).json({
            err: err
        })
    }
};
var addUserOld = async (req, res, next) => {
    try {
        console.log(req.body)
        const typeproperty_id = req.body.typeproperty_id;
        const referpromocode = req.body.referpromocode;

        if (typeproperty_id === "1") {
            const createpromodetaildata = {
                referpromocode: referpromocode,
            }
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                promoter_code_user_id: req.body.promoter_code_user_id
            }
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    const callfun1 = async () => {
                        const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                        //  const pi = await callmembership
                        if (callmembership.success === true) {
                            console.log('create membership table')
                            const fun2 = async () => {
                                const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                                //   const p2 = await callsignupuserpromodetailcreate
                                if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                                    res.status(200).json({
                                        success: true,
                                        msg: "User Account Create",
                                        result: callapi.result,
                                        // procode_status: resu.result
                                    });
                                }
                                else {
                                    return next(new ErrorResponse("update customer table failed", 400))
                                }
                            }
                            fun2()

                        }
                        else {
                            return next(new ErrorResponse("membershiptable not create", 400))
                        }
                    }
                    callfun1()

                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }

        }
        else if (typeproperty_id === '2') {
            // console.log('2')
           // ${req.body.name.replace(/ /g, '-')}
            const promoter_code = `PC-${randomize('Aa0',8)}`;
            const referpromocode = req.body.referpromocode;
            const createpromodetaildata = {
                referpromocode: referpromocode,
            }
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                promoter_code: promoter_code,
                promoter_code_user_id: req.body.promoter_code_user_id
            }

            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                // const callapi = await UserCreate.CreateUser(data)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    const callfun1 = async () => {
                        const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                        //  const pi = await callmembership
                        if (callmembership.success === true) {
                            console.log('create membership table')
                            const fun2 = async () => {
                                const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                                //   const p2 = await callsignupuserpromodetailcreate
                                if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                                    res.status(200).json({
                                        success: true,
                                        msg: "User Account Create",
                                        result: callapi.result,
                                        // procode_status: resu.result
                                    });
                                }
                                else {
                                    return next(new ErrorResponse("update customer table failed", 400))
                                }
                            }
                            fun2()

                        }
                        else {
                            return next(new ErrorResponse("membershiptable not create", 400))
                        }
                    }
                    callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else if (typeproperty_id === '3') {
            const createpromodetaildata = {
                referpromocode: referpromocode,

            }
            console.log('3')
            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                type_property_id: req.body.typeproperty_id,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                promoter_code_user_id: req.body.promoter_code_user_id

            }
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id
            ) {
                console.log(req.body);
                // const callapi = await UserCreate.CreateUser(data)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    const callfun1 = async () => {
                        const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                        //  const pi = await callmembership
                        if (callmembership.success === true) {
                            console.log('create membership table')
                            const fun2 = async () => {
                                const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                                //   const p2 = await callsignupuserpromodetailcreate
                                if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                                    res.status(200).json({
                                        success: true,
                                        msg: "User Account Create",
                                        result: callapi.result,
                                        // procode_status: resu.result
                                    });
                                }
                                else {
                                    return next(new ErrorResponse("update customer table failed", 400))
                                }
                            }
                            fun2()

                        }
                        else {
                            return next(new ErrorResponse("membershiptable not create", 400))
                        }
                    }
                    callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else if (typeproperty_id === '4') {
            const createpromodetaildata = {
                referpromocode: referpromocode,

            }
            const promoter_code = `SC-${randomize('Aa0',8)}`;

            const data = {
                name: req.body.name,
                email: req.body.email,
                mobileno: req.body.mobileno,
                pwd: req.body.password,
                type: req.body.type,
                status: "0",
                new_user_payment_status:"0",
                image_path: null,
                image: null,
                type_property_id: typeproperty_id,
                promoter_code: promoter_code,
                desigination_school_person: req.body.desigination_school_person,
                city: req.body.city,
                state: req.body.state,
                pincode: req.body.pincode,
                promoter_code_user_id: req.body.promoter_code_user_id
                // refrelcode:req.body.refrelcode
            }
            console.log(data)
            if (data.name && data.email && data.mobileno && data.pwd && data.type
                && data.type_property_id && data.desigination_school_person && data.city &&
                data.state && data.pincode
            ) {
                console.log(req.body);
                // const callapi = await UserCreate.CreateUser(data)
                // console.log(callapi)
                const callapi = await UserCreate.CreateUser(data)
                if (callapi.success === true) {
                    const callfun1 = async () => {
                        const callmembership = await UserCreate.createMembershipTable(callapi.result.id)
                        //  const pi = await callmembership
                        if (callmembership.success === true) {
                            console.log('create membership table')
                            const fun2 = async () => {
                                const callsignupuserpromodetailcreate = await UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, callmembership.result.id)
                                //   const p2 = await callsignupuserpromodetailcreate
                                if (callsignupuserpromodetailcreate.msg === 'Success update subcription id' && callsignupuserpromodetailcreate.success === true) {
                                    res.status(200).json({
                                        success: true,
                                        msg: "User Account Create",
                                        result: callapi.result,
                                        // procode_status: resu.result
                                    });
                                }
                                else {
                                    return next(new ErrorResponse("update customer table failed", 400))
                                }
                            }
                            fun2()

                        }
                        else {
                            return next(new ErrorResponse("membershiptable not create", 400))
                        }
                    }
                    callfun1()
                    // const callmembership = UserCreate.createMembershipTable(callapi.result.id)
                    // const pi = await callmembership
                    // if (pi.success === true) {
                    //     console.log('create membership table')
                    //     const callsignupuserpromodetailcreate = UserCreate.CreateSignUpCreatePromoDetail(createpromodetaildata, callapi.result.id, pi.result.id)
                    //     const p2 = await callsignupuserpromodetailcreate
                    //     console.log(p2)
                    //     if (p2.msg === 'Success update subcription id' && p2.success === true) {
                    //         res.status(200).json({
                    //             success: true,
                    //             msg: "User Account Create",
                    //             result: callapi.result,
                    //             // procode_status: resu.result
                    //         });
                    //     }
                    //     else {
                    //         return next(new ErrorResponse("update customer table failed", 400))
                    //     }
                    // }
                    // else {
                    //     return next(new ErrorResponse("membershiptable not create", 400))
                    // }
                }
                else {
                    return next(new ErrorResponse("user table not create", 400))
                }
            }
            else {
                return next(new ErrorResponse("all field is required", 400))
            }
        }
        else {
            return next(new ErrorResponse("Something Error", 400))
        }
    } catch (err) {
        // next(err)
        res.status(500).json({
            err: err
        })
    }
};

var loginUserOld = async (req, res, next) => {
    try {
        //  console.log(req.body);
        const username = req.body.email;
        const password = req.body.password;
        console.log(username, password)
        User.findAll({
            where: {
                [Op.or]: [
                    { email: username },
                    { mobileno: `91${username}` }
                ]
            },
        })
            .then((result) => {
                console.log(result);
                if (result.length > 0) {
                    const data = result;
                    var pass_hash = result[0].password;
                    var pass_string = password;
                    console.log("result here",result)
                    bcrypt.compare(pass_string, pass_hash, (err, valid) => {
                        console.log(err, valid)
                        if (valid === true) {

                            const usersubscriptionstatuschange = async () => {
                                const callapi = await AuthServices.updateCustmoerSubscriptionstatus(result[0].id)
                                console.log(callapi)
                            }
                            console.log(result[0].subscription_id)
                            MembershipUser.findOne({
                                where: { user_id: result[0].id, id: result[0].subscription_id }
                            })
                                .then(memberresult => {
                                    console.log(memberresult)
                                    if (memberresult) {
                                        if (memberresult.subscription_start_date && memberresult.subscription_end_date) {
                                            const callsubcheck = async () => {
                                                const subsdata = await MembershipServices.newvalidatesubscriptiondate(memberresult.id)
                                                    .then(response => {
                                                        console.log(response)
                                                        if (response.success === true) {
                                                            console.log(true)
                                                            const payload = {
                                                                idUser: result[0].id,
                                                                timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                                                                role: result[0].type
                                                            }
                                                            console.log(payload)
                                                            const expiration = "20h"
                                                            // const secret = `${result[0].id}`
                                                            const token = jwt.sign(payload, process.env.SECRET, {
                                                                expiresIn: expiration
                                                            });
                                                        //    delete result[0]._previousDataValues.id;
                                                        //    delete result[0].dataValues.id;
                                                        //     console.log("====>>sending response ------>",result[0])
                                                            res.status(200).json({
                                                                success: true,
                                                                msg: "find user",
                                                                result: result[0],
                                                                token: token,
                                                                user_status: "old User"

                                                            });
                                                        }
                                                        else {
                                                            User.update(
                                                                { sub_exp_status: '1', subscription_status: "0" },
                                                                { where: { id: result[0].id } }
                                                            )
                                                            MembershipUser.update(
                                                                { Status: "0" },
                                                                { where: { id: memberresult.id } }
                                                            ).then(updateresult => {
                                                                User.findOne({
                                                                    where: { id: result[0].id }
                                                                }).then(resultdata => {
                                                                    res.status(200).json({
                                                                        success: true,
                                                                        msg: "subscription expire",
                                                                        result: resultdata,
                                                                        user_status: "old User"
                                                                    });
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse(err, 400))
                                                                    })
                                                            })
                                                                .catch(err => {
                                                                    return next(new ErrorResponse(err, 400))
                                                                })


                                                            // usersubscriptionstatuschange()

                                                            // return next(new ErrorResponse("subscription expire", 400))
                                                        }
                                                    })
                                                    .catch(err => {
                                                        console.log(err, "error")
                                                        if (err.success === false) {
                                                            User.update(
                                                                { sub_exp_status: '1', subscription_status: "0" },
                                                                { where: { id: result[0].id } }
                                                            )
                                                            MembershipUser.update(
                                                                { Status: "0" },
                                                                { where: { id: memberresult.id } }
                                                            ).then(resultupdate => {
                                                                User.findOne({
                                                                    where: { id: result[0].id }
                                                                }).then(resultdata => {
                                                                    res.status(200).json({
                                                                        success: true,
                                                                        msg: "find user",
                                                                        result: resultdata,
                                                                        user_status: "old User"
                                                                    });
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse(err, 400))
                                                                    })
                                                            })
                                                                .catch(err => {
                                                                    return next(new ErrorResponse("Something Error", 400))
                                                                })

                                                            // usersubscriptionstatuschange()

                                                        }
                                                        else {
                                                            return next(new ErrorResponse("Something Error", 400))
                                                        }

                                                    })

                                            }
                                            callsubcheck()
                                        }
                                        else {
                                            res.json({
                                                success: true,
                                                msg: 'new User',
                                                result: result[0],
                                                user_status: 'new User'
                                            })
                                        }

                                    }
                                    else {
                                        res.json({
                                            success: true,
                                            msg: 'new User',
                                            result: result[0],
                                            user_status: 'new User'
                                        })
                                    }

                                })
                                .catch(err => {
                                    return next(new ErrorResponse("something error", 400))
                                })
                            // const callsubcheck = async () => {
                            //   const subsdata = await MembershipServices.validatesubscriptiondate(result[0].id)
                            //     .then(response => {
                            //       console.log(response)
                            //       if (response.success === true) {
                            //         console.log(true)
                            //         const payload = {
                            //           idUser: result[0].id,
                            //           timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                            //           role: result[0].type
                            //         }
                            //         console.log(payload)
                            //         const expiration = "20h"
                            //         // const secret = `${result[0].id}`
                            //         const token = jwt.sign(payload, process.env.SECRET, {
                            //           expiresIn: expiration
                            //         });
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "find user",
                            //           result: result,
                            //           token: token,
                            //           usertype:result[0].type_property_id,
                            //           subscription_status: '1',
                            //           user_status:"old User"

                            //         });
                            //       }
                            //       else{
                            //         usersubscriptionstatuschange()
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "subscription expire",
                            //           result: result,
                            //           usertype:result[0].type_property_id,
                            //           subscription_status: '0',
                            //           sub_exp_status:"1",
                            //           user_status:"old User"
                            //         });
                            //         // return next(new ErrorResponse("subscription expire", 400))
                            //       }
                            //     })
                            //     .catch(err => {
                            //       console.log(err, "error")
                            //       if(err.success===false){
                            //         usersubscriptionstatuschange()
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "find user",
                            //           result: result,
                            //           // token: token,
                            //           subscription_status: '0',
                            //           user_status:"old User"
                            //         });
                            //       }
                            //       else{
                            //         return next(new ErrorResponse("Something Error", 400))
                            //       }

                            //     })

                            // }
                            // // check membershiptable exist for user or not 
                            // const callcheckmembershipuser=async ()=>{
                            //   const callapi=await MembershipServices.findtableusermembership(result[0].id)
                            //   console.log(callapi)
                            //   if(callapi.success===true){
                            //     callsubcheck()
                            //   }
                            //   else{
                            //     const payload = {
                            //       idUser: result[0].id,
                            //       timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                            //       role: result[0].type
                            //     }
                            //     console.log(payload)
                            //     const expiration = "20h"
                            //     // const secret = `${result[0].id}`
                            //     const token = jwt.sign(payload, process.env.SECRET, {
                            //       expiresIn: expiration
                            //     });
                            //     res.status(200).json({
                            //       success: true,
                            //       msg: "find user",
                            //       result: result,
                            //       token: token,
                            //       usertype:result[0].type_property_id,
                            //       subscription_status: '0',
                            //       user_status:"new User"
                            //     });
                            //   }
                            // }
                            // callcheckmembershipuser()

                        } else {
                            return next(new ErrorResponse("User doesn't exists", 400))
                        }
                    });
                } else {
                    return next(new ErrorResponse("User doesn't exists", 400))
                }
            })
            .catch((err) => {
                console.log(err)
                return next(new ErrorResponse("User doesn't exists", 400))
            });
    } catch (err) {
        next(err)
    }
};
var loginUser = async (req, res, next) => {
    try {
       
        //  console.log(req.body);
        const username = req.body.email;
        const password = req.body.password;
        console.log(username, password)
        User.findAll({
            where: {
                [Op.or]: [
                    { email: username },
                    { mobileno: username }
                ]
            },
        })
            .then((result) => {
               
                console.log(result);
                if (result.length > 0) {
                    const data = result;
                    var pass_hash = result[0].password;
                    var pass_string = password;
                    console.log("result here",result)
                    bcrypt.compare(pass_string, pass_hash, (err, valid) => {
                        console.log(err, valid)
                        if (valid === true) {

                            const usersubscriptionstatuschange = async () => {
                                const callapi = await AuthServices.updateCustmoerSubscriptionstatus(result[0].id)
                                console.log(callapi)
                            }
                            console.log(result[0].subscription_id)
                            MembershipUser.findOne({
                                where: { user_id: result[0].id, id: result[0].subscription_id }
                            })
                                .then(memberresult => {
                                    console.log(memberresult)
                                     // device_token Store 
                                    if(req.body.device_token)
                                    {
                                        User.update(
                                            { device_token:  req.body.device_token},
                                            { 
                                                where: {email: username}
                                            }
                                        )
                                    }
                                    // End Device_token
                                    if (memberresult) {
                                        if (memberresult.subscription_start_date && memberresult.subscription_end_date) {
                                            const callsubcheck = async () => {
                                                const subsdata = await MembershipServices.newvalidatesubscriptiondate(memberresult.id)
                                                    .then(response => {
                                                        console.log(response)
                                                        if (response.success === true) {
                                                            console.log(true)
                                                            const payload = {
                                                                idUser: result[0].id,
                                                                timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                                                                role: result[0].type
                                                            }
                                                            console.log(payload)
                                                            const expiration = "20h"
                                                            // const secret = `${result[0].id}`
                                                            const token = jwt.sign(payload, process.env.SECRET, {
                                                                expiresIn: expiration
                                                            });
                                                        //    delete result[0]._previousDataValues.id;
                                                        //    delete result[0].dataValues.id;
                                                        //     console.log("====>>sending response ------>",result[0])
                                                            res.status(200).json({
                                                                success: true,
                                                                msg: "find user",
                                                                result: result[0],
                                                                token: token,
                                                                user_status: "old User"

                                                            });
                                                        }
                                                        else {
                                                            User.update(
                                                                { sub_exp_status: '1', subscription_status: "0" },
                                                                { where: { id: result[0].id } }
                                                            )
                                                            MembershipUser.update(
                                                                { Status: "0" },
                                                                { where: { id: memberresult.id } }
                                                            ).then(updateresult => {
                                                                User.findOne({
                                                                    where: { id: result[0].id }
                                                                }).then(resultdata => {
                                                                    res.status(200).json({
                                                                        success: true,
                                                                        msg: "subscription expire",
                                                                        result: resultdata,
                                                                        user_status: "old User"
                                                                    });
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse(err, 400))
                                                                    })
                                                            })
                                                                .catch(err => {
                                                                    return next(new ErrorResponse(err, 400))
                                                                })

                                                                subsdata();
                                                            //  usersubscriptionstatuschange()

                                                            // return next(new ErrorResponse("subscription expire", 400))
                                                        }
                                                    })
                                                    .catch(err => {
                                                        console.log(err, "error")
                                                        if (err.success === false) {
                                                            User.update(
                                                                { sub_exp_status: '1', subscription_status: "0" },
                                                                { where: { id: result[0].id } }
                                                            )
                                                            MembershipUser.update(
                                                                { Status: "0" },
                                                                { where: { id: memberresult.id } }
                                                            ).then(resultupdate => {
                                                                User.findOne({
                                                                    where: { id: result[0].id }
                                                                }).then(resultdata => {
                                                                    res.status(200).json({
                                                                        success: true,
                                                                        msg: "find user",
                                                                        result: resultdata,
                                                                        user_status: "old User"
                                                                    });
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse(err, 400))
                                                                    })
                                                            })
                                                                .catch(err => {
                                                                    return next(new ErrorResponse("Something Error", 400))
                                                                })

                                                            // usersubscriptionstatuschange()

                                                        }
                                                        else {
                                                            return next(new ErrorResponse("Something Error", 400))
                                                        }

                                                    })

                                            }
                                            callsubcheck()
                                        }
                                        else {
                                            res.json({
                                                success: true,
                                                msg: 'new User',
                                                result: result[0],
                                                user_status: 'new User'
                                            })
                                        }

                                    }
                                    else {
                                        res.json({
                                            success: true,
                                            msg: 'new User',
                                            result: result[0],
                                            user_status: 'new User'
                                        })
                                    }

                                })
                                .catch(err => {
                                    return next(new ErrorResponse("something error", 400))
                                })
                            // const callsubcheck = async () => {
                            //   const subsdata = await MembershipServices.validatesubscriptiondate(result[0].id)
                            //     .then(response => {
                            //       console.log(response)
                            //       if (response.success === true) {
                            //         console.log(true)
                            //         const payload = {
                            //           idUser: result[0].id,
                            //           timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                            //           role: result[0].type
                            //         }
                            //         console.log(payload)
                            //         const expiration = "20h"
                            //         // const secret = `${result[0].id}`
                            //         const token = jwt.sign(payload, process.env.SECRET, {
                            //           expiresIn: expiration
                            //         });
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "find user",
                            //           result: result,
                            //           token: token,
                            //           usertype:result[0].type_property_id,
                            //           subscription_status: '1',
                            //           user_status:"old User"

                            //         });
                            //       }
                            //       else{
                            //         usersubscriptionstatuschange()
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "subscription expire",
                            //           result: result,
                            //           usertype:result[0].type_property_id,
                            //           subscription_status: '0',
                            //           sub_exp_status:"1",
                            //           user_status:"old User"
                            //         });
                            //         // return next(new ErrorResponse("subscription expire", 400))
                            //       }
                            //     })
                            //     .catch(err => {
                            //       console.log(err, "error")
                            //       if(err.success===false){
                            //         usersubscriptionstatuschange()
                            //         res.status(200).json({
                            //           success: true,
                            //           msg: "find user",
                            //           result: result,
                            //           // token: token,
                            //           subscription_status: '0',
                            //           user_status:"old User"
                            //         });
                            //       }
                            //       else{
                            //         return next(new ErrorResponse("Something Error", 400))
                            //       }

                            //     })

                            // }
                            // // check membershiptable exist for user or not 
                            // const callcheckmembershipuser=async ()=>{
                            //   const callapi=await MembershipServices.findtableusermembership(result[0].id)
                            //   console.log(callapi)
                            //   if(callapi.success===true){
                            //     callsubcheck()
                            //   }
                            //   else{
                            //     const payload = {
                            //       idUser: result[0].id,
                            //       timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                            //       role: result[0].type
                            //     }
                            //     console.log(payload)
                            //     const expiration = "20h"
                            //     // const secret = `${result[0].id}`
                            //     const token = jwt.sign(payload, process.env.SECRET, {
                            //       expiresIn: expiration
                            //     });
                            //     res.status(200).json({
                            //       success: true,
                            //       msg: "find user",
                            //       result: result,
                            //       token: token,
                            //       usertype:result[0].type_property_id,
                            //       subscription_status: '0',
                            //       user_status:"new User"
                            //     });
                            //   }
                            // }
                            // callcheckmembershipuser()

                        } else {
                            return next(new ErrorResponse("User doesn't exists", 400))
                        }
                    });
                } else {
                    return next(new ErrorResponse("User doesn't exists", 400))
                }
            })
            .catch((err) => {
                console.log(err)
                return next(new ErrorResponse("User doesn't exists", 400))
            });
    } catch (err) {
        next(err)
    }
};
var CheckMembershipexpiry = async (req, res, next) => {
    try {
        const user_id = req.body.user_id;
        User.findOne({
            where: { id: user_id }
        }).then(userdetailresponse => {
            const username = userdetailresponse.email;
            const password = userdetailresponse.password;
            User.findAll({
                where: {
                    [Op.or]: [
                        { email: username },
                        { mobileno: `91${username}` }
                    ]
                },
            })
                .then((result) => {
                    console.log("before delete---->>",result);
                    if (result.length > 0) {
                        // const data = result;
                        // var pass_hash = result[0].password;
                        // var pass_string = password;
                        // bcrypt.compare(pass_string, pass_hash, (err, valid) => {
                            // console.log(err, valid)
                            // if (valid === true) {
                                delete result[0].dataValues.password;
                                delete result[0]._previousDataValues.password;
                                console.log("after delete -->",result) 
                                console.log(result[0].subscription_id)
                                MembershipUser.findOne({
                                    where: { user_id: result[0].id, id: result[0].subscription_id }
                                })
                                    .then(memberresult => {
                                        console.log(memberresult)
                                        if (memberresult) {
                                            if (memberresult.subscription_start_date && memberresult.subscription_end_date) {
                                                const callsubcheck = async () => {
                                                    const subsdata = await MembershipServices.newvalidatesubscriptiondate(memberresult.id)
                                                        .then(response => {
                                                            console.log(response)
                                                            if (response.success === true) {
                                                                console.log(true)
                                                                const payload = {
                                                                    idUser: result[0].id,
                                                                    timeStampCreateToken: moment().format('YYYY-MM-DD hh:mm:ss'),
                                                                    role: result[0].type
                                                                }
                                                                console.log(payload)
                                                                const expiration = "20h"
                                                                // const secret = `${result[0].id}`
                                                                const token = jwt.sign(payload, process.env.SECRET, {
                                                                    expiresIn: expiration
                                                                });

                                                                console.log("result data check --->",result[0])
                                                                res.status(200).json({
                                                                    success: true,
                                                                    msg: "find user",
                                                                    result: result[0],
                                                                    token: token,
                                                                    user_status: "old User"
    
                                                                });
                                                            }
                                                            else {
                                                                User.update(
                                                                    { sub_exp_status: '1', subscription_status: "0" },
                                                                    { where: { id: result[0].id } }
                                                                )
                                                                MembershipUser.update(
                                                                    { Status: "0" },
                                                                    { where: { id: memberresult.id } }
                                                                ).then(updateresult => {
                                                                    User.findOne({
                                                                        where: { id: result[0].id }
                                                                    }).then(resultdata => {
                                                                        res.status(200).json({
                                                                            success: true,
                                                                            msg: "subscription expire",
                                                                            result: resultdata,
                                                                            user_status: "old User"
                                                                        });
                                                                    })
                                                                        .catch(err => {
                                                                            return next(new ErrorResponse(err, 400))
                                                                        })
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse(err, 400))
                                                                    })
    
    
                                                                // usersubscriptionstatuschange()
    
                                                                // return next(new ErrorResponse("subscription expire", 400))
                                                            }
                                                        })
                                                        .catch(err => {
                                                            console.log(err, "error")
                                                            if (err.success === false) {
                                                                User.update(
                                                                    { sub_exp_status: '1', subscription_status: "0" },
                                                                    { where: { id: result[0].id } }
                                                                )
                                                                MembershipUser.update(
                                                                    { Status: "0" },
                                                                    { where: { id: memberresult.id } }
                                                                ).then(resultupdate => {
                                                                    User.findOne({
                                                                        where: { id: result[0].id }
                                                                    }).then(resultdata => {
                                                                        res.status(200).json({
                                                                            success: true,
                                                                            msg: "find user",
                                                                            result: resultdata,
                                                                            user_status: "old User"
                                                                        });
                                                                    })
                                                                        .catch(err => {
                                                                            return next(new ErrorResponse(err, 400))
                                                                        })
                                                                })
                                                                    .catch(err => {
                                                                        return next(new ErrorResponse("Something Error", 400))
                                                                    })
    
                                                                // usersubscriptionstatuschange()
    
                                                            }
                                                            else {
                                                                return next(new ErrorResponse("Something Error", 400))
                                                            }
    
                                                        })
    
                                                }
                                                callsubcheck()
                                            }
                                            else {
                                                res.json({
                                                    success: true,
                                                    msg: 'new user',
                                                    result: result[0],
                                                    user_status: 'new user'
                                                })
                                            }
    
                                        }
                                        else {
                                            res.json({
                                                success: true,
                                                msg: 'new user',
                                                result: result[0],
                                                user_status: 'new user'
                                            })
                                        }
    
                                    })
                                    .catch(err => {
                                        return next(new ErrorResponse("something error", 400))
                                    })
    
    
                            // } 
                            // else {
                            //     return next(new ErrorResponse("User doesn't exist", 400))
                            // }
                        // });
                    } else {
                        return next(new ErrorResponse("User doesn't exists", 400))
                    }
                })
                .catch((err) => {
                    console.log(err)
                    return next(new ErrorResponse("User doesn't exists", 400))
                });
        })
            .catch(err => {
                res.json({
                    result: err
                })
            })
       
    } catch (err) {
        next(err)
    }
}
var findUserWalletAmount=async(req,res,next)=>{
    try{
        UserWallet.findOne({
            where:{user_id:req.params.user_id}
        })
        .then(response=>{
            res.json({
                success:true,
                msg:"find wallet",
                result:response
            })
        })
        .catch(err=>{
            return next(new ErrorResponse(err, 400))
        })
    }
    catch(err){
        next(err)
    }
}


module.exports = {
    addUser, loginUser, CheckMembershipexpiry,findUserWalletAmount
}