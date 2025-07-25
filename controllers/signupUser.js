var db = require("../config/database");
const { Op } = require("sequelize");
var ErrorResponse = require('../utils/errorResponse');
var mysql = require("mysql2");
const jwt = require("jsonwebtoken");
var AuthServices = require('../service/authservices');
var randomize = require('randomatic');
var customerWalletServices = require('../service/customer_wallet');
// const {protect} = require('../../middleware/auth');
var MembershipServices = require('../service/membershipservices');
const Razorpay = require('razorpay')

const User = db.customer;
const PaymentDetail = db.payment_detail;
const MembershipUser = db.membershipUser;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var db = require("../config/database");
const Customer = db.customer;
const con = require('../config/db_config');
var moment = require('moment');
const e = require("express");

var GetUserType = async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      const query = "SELECT * FROM customer_type";
      con.query(query, function (err, result, fields) {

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
};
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
        status: "1",
        image_path: null,
        image: null,
        promoter_code_user_id: req.body.promoter_code_user_id
      }
      if (data.name && data.email && data.mobileno && data.pwd && data.type
        && data.type_property_id
      ) {
        console.log(req.body);
        const callapi = await AuthServices.createuser(req, res, next, data, createpromodetaildata)
        console.log(callapi)
      }
      else {
        return next(new ErrorResponse("all field is required", 400))
      }

    }
    else if (typeproperty_id === '2') {
      // console.log('2')
      const promoter_code = `${req.body.name.replace(/ /g, '-')}${randomize('Aa0', 10)}`;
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
        status: "1",
        image_path: null,
        image: null,
        promoter_code: promoter_code,
        promoter_code_user_id: req.body.promoter_code_user_id
      }

      if (data.name && data.email && data.mobileno && data.pwd && data.type
        && data.type_property_id
      ) {
        const callapi = await AuthServices.createuser(req, res, next, data, createpromodetaildata)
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
        status: "1",
        image_path: null,
        image: null,
        promoter_code_user_id: req.body.promoter_code_user_id

      }
      if (data.name && data.email && data.mobileno && data.pwd && data.type
        && data.type_property_id
      ) {
        console.log(req.body);
        const callapi = await AuthServices.createuser(req, res, next, data, createpromodetaildata)
        console.log(callapi)
      }
      else {
        return next(new ErrorResponse("all field is required", 400))
      }
    }
    else if (typeproperty_id === '4') {
      console.log('4')
      const createpromodetaildata = {
        referpromocode: referpromocode,

      }
      const promoter_code = `${req.body.name.replace(/ /g, '-')}${randomize('Aa0', 10)}`;

      const data = {
        name: req.body.name,
        email: req.body.email,
        mobileno: req.body.mobileno,
        pwd: req.body.password,
        type: req.body.type,
        status: "1",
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
        const callapi = await AuthServices.createuser(req, res, next, data, createpromodetaildata)
        console.log(callapi)
      }
      else {
        return next(new ErrorResponse("all field is required", 400))
      }
    }
    else {
      return next(new ErrorResponse("Something Error", 400))
    }

    // console.log(data)


  } catch (err) {
    next(err)
  }
};
var loginUser = async (req, res, next) => {
  try {
    //  console.log(req.body);
    const username = req.body.email;
    const password = req.body.password;
    User.findAll({
      where: {
        [Op.or]: [
          { email: username },
          { mobileno: `91${username}` }
        ]
      },
    })
      .then((result) => {
        // console.log(result);
        if (result.length > 0) {
          const data = result;
          var pass_hash = result[0].password;
          var pass_string = password;
          bcrypt.compare(pass_string, pass_hash, (err, valid) => {
            if (valid === true) {
              const usersubscriptionstatuschange = async () => {
                const callapi = await AuthServices.updateCustmoerSubscriptionstatus(result[0].id)
                console.log(callapi)
              }
              const callsubcheck = async () => {
                const subsdata = await MembershipServices.validatesubscriptiondate(result[0].id)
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
                      res.status(200).json({
                        success: true,
                        msg: "find user",
                        result: result,
                        token: token,
                        usertype: result[0].type_property_id,
                        subscription_status: '1',
                        user_status: "old User"

                      });
                    }
                    else {
                      usersubscriptionstatuschange()
                      res.status(200).json({
                        success: true,
                        msg: "subscription expire",
                        result: result,
                        usertype: result[0].type_property_id,
                        subscription_status: '0',
                        sub_exp_status: "1",
                        user_status: "old User"
                      });
                      // return next(new ErrorResponse("subscription expire", 400))
                    }
                  })
                  .catch(err => {
                    console.log(err, "error")
                    if (err.success === false) {
                      usersubscriptionstatuschange()
                      res.status(200).json({
                        success: true,
                        msg: "find user",
                        result: result,
                        // token: token,
                        subscription_status: '0',
                        user_status: "old User"
                      });
                    }
                    else {
                      return next(new ErrorResponse("Something Error", 400))
                    }

                  })

              }
              // check membershiptable exist for user or not 
              const callcheckmembershipuser = async () => {
                const callapi = await MembershipServices.findtableusermembership(result[0].id)
                console.log(callapi)
                if (callapi.success === true) {
                  callsubcheck()
                }
                else {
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
                  res.status(200).json({
                    success: true,
                    msg: "find user",
                    result: result,
                    token: token,
                    usertype: result[0].type_property_id,
                    subscription_status: '0',
                    user_status: "new User"
                  });
                }
              }
              callcheckmembershipuser()

            } else {
              return next(new ErrorResponse("User doesn't exists", 400))
            }
          });
        } else {
          return next(new ErrorResponse("User doesn't exists", 400))
        }
      })
      .catch((err) => {
        return next(new ErrorResponse("User doesn't exists", 400))
      });
  } catch (err) {
    next(err)
  }
};
var finduser = async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        `SELECT * FROM customers WHERE id=${req.params.id} `,
        function (err, result, fields) {
          if (err) {
            return next(new ErrorResponse(err, 400))
          } else {
            console.log(result);
            delete result[0].password;
            console.log("after delete -->",result);
            res.status(200).json({
              success: true,
              msg: "find success",
              result: result,
            });
          }
        }
      );
    });
  } catch (err) {
    next(err)
  }
};
// find user by email id
var finduserByemailid = async (req, res) => {
  try {
    const emailExists = await User.findOne({ where: { email: req.body.email } });
    if (emailExists) {
      res.json({
        msg: 'Valid User'
      })
    }
    else {
      res.json({
        msg: 'User Not Valid'
      })
    }
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "error",
      err: err
    });
  }
};
var updateuserDetail = async (req, res) => {
  try {
    const user_id = req.body.user_id;
    const account_holder_name = req.body.account_holder_name;
    const account_number = req.body.account_number;
    const ifsc_code = req.body.ifsc_code;
    const bankname = req.body.bankname;
    const result = await Customer.update(
      { name: req.body.name, mobileno: req.body.mobileno },
      { where: { email: req.body.email } }
    );
    // delete result['id'];
    // delete result['loginid'];
    console.log("success result --->>", result)
    res.send({
      msg: "success",
      result: result,
    });
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "something error",
    });
  }
};

var updateUserPassword = async (req, res) => {
  try {

    if (req.body.account && req.body.password) {
      bcrypt.hash(req.body.password, saltRounds, async (err, hash) => {
        if (err) {
          res.send({
            msg: "Invalid Request",
            err: err
          });
          console.log(err)
        } else {
          console.log(hash);
          con.connect(function (err) {
            if (err) throw err;
            // jwt.verify(req.body.token, process.env.SECRET, (jwt_error, jwt_data) => {
            //   if (jwt_error) {
            //     res.status(404).send({
            //       msg: 'Invalid Request',
            //       err: jwt_error
            //     })
            //   } else {
            //     con.query("SELECT * FROM customers WHERE id=?", [jwt_data.idUser], (error, user_data) => {
            //       if (error) {
            //         console.log("error in get data update api", error)
            //         res.status(404).send({
            //           msg: 'Invalid Request',
            //           err: error
            //         })
            //       } else {
            //         if (user_data[0].email == req.body.account || user_data[0].mobileno == `91${req.body.account}`) {
            //           con.query(`UPDATE customers SET password= ? WHERE email=? OR mobileno= ? `, [hash, req.body.account, `91${req.body.account}`], function (err, result, fields) {
            //             if (err) {
            //               res.status(404).send({
            //                 msg: 'Invalid Request',
            //                 err: err
            //               })
            //             }
            //             else {
            //               console.log("update result --->>", result);
            //               res.status(200).send({
            //                 msg: 'Update Successfully',
            //                 // result: result
            //               })
            //             }
            //           });
            //         } else {
            //           console.log("email or phoneno not matched update api --->", user_data);
            //           res.status(404).send({
            //             msg: 'Invalid Request',
            //             err: `email or phoneno not matched`
            //           })
            //         }
            //       }
            //     })
            //   }
            // })

            con.query(`UPDATE customers SET password= ? WHERE email=? OR mobileno= ? `, [hash, req.body.account, `91${req.body.account}`], function (err, result, fields) {
              if (err) {
                res.status(404).send({
                  msg: 'Invalid Request',
                  err: err
                })
              }
              else {
                console.log("update result --->>", result);
                res.status(200).send({
                  msg: 'Update Success',
                  result: result
                })
              }
            });

          });
        }
      });
    }
    else {
      res.json({
        msg: 'email or Mobileno field is empty',

      })
    }
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "Invalid Request",
      err: err
    });
  }
};
var walletadd = async (req, res, next) => {

  try {
    const callapi = await customerWalletServices.walletaddCreate("11", 1000);
    console.log(callapi)
  }
  catch (err) {
    next(err)
  }
}
var GetUserTypeList = async (req, res, next) => {
  try {
   
    con.connect(function (err) {
      if (err) {
        return next(new ErrorResponse(err, 400))
      }
      else {
        con.query(
          `SELECT * FROM customer_type`,
          function (err, result, fields) {
            if (err) {
              return next(new ErrorResponse(err, 400))
            } else {
              con.query("SELECT * FROM package", function (err, packageresult, fields) {
                if (err) {
                  return next(new ErrorResponse(err, 400))
                }
                else {
                  const query = "SELECT * FROM discount";
                  con.query(query, function (err, discountresult, fields) {

                    if (err) {
                      return next(new ErrorResponse(err, 400))
                    }
                    else {
                      result.forEach((els) => {
                        els.discount;
                        discountresult.forEach((es) => {
                          if (els.property_id === `${es.forUser}`) {
                            els.discount = es.amount
                          }
                        })
                      })
                      result.forEach((e) => {
                        e.packageprice;
                        e.packageprice1;
                        packageresult.forEach((el) => {
                          if (e.property_id === `${el.pack_type}`) {
                            e.packageprice = parseFloat(el.sales_price) -0;
                            months = Math.floor(el.days / 30);
                            days = el.days%30;
                            if(days === 0)
                            {
                              e.value = months+' Month';
                            }else{
                              e.value = el.days+' Days';
                            }
                            console.log(el)
                          }
                        })

                      })
                      res.status(200).json({
                        success: true,
                        msg: 'list find success',
                        result: result,
                        videolonk: 'https://youtu.be/0m2T00iGmiE'
                      })

                    }
                  });

                }
              });
              console.log(result);
              // res.status(200).send({
              //   success: true,
              //   msg: "find success",
              //   result: result,
              // });
            }
          }
        )
      }
    })
  }
  catch (err) {
    next(err)
  }
}
var findpromocode = async (req, res, next) => {
  try {
    console.log(req.params)
    const code = req.params.code
    const type_property_id = req.params.type_property_id;
    // const user_id=req.params.user_id
    // const type promoter_code:code
    const result = await User.findOne({ where: { promoter_code: code } });
    if (result) {
      if (result.type_property_id === type_property_id && result.promoter_code === code) {
        res.status(200).json({
          success: true,
          msg: 'Promo Code Is Valid',
          result: result
        })
      }
      else if (result.type_property_id !== type_property_id) {
        if (result.type_property_id === '2') {
          return next(new ErrorResponse("If you want to use Promoter code, then Create account as Normal User", 400))
        }
        else if (result.type_property_id === "4") {
          return next(new ErrorResponse("If you want to use school code, then Create account as Student", 400))
        }
      }
      else {
        return next(new ErrorResponse("Invalid Promocode", 400))
      }
    }
    else {
      return next(new ErrorResponse("Invalid Promocode", 400))
    }
  }
  catch (err) {
    next(err)
  }
}
 var finduserwithsubscriptionlist = async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        `SELECT * FROM customers WHERE id=${req.params.id} `,
        function (err, result, fields) {
          if (err) {
            return next(new ErrorResponse(err, 400))
          } else {
            console.log(result);
            con.query(`SELECT * FROM package WHERE pack_type=?`, [result[0].type_property_id], function (err1, data, fields1) {
              if (err1) {
                return next(new ErrorResponse(err, 400))
              }
              else {
                res.status(200).json({
                  success: true,
                  msg: "find success",
                  result: result,
                  planlist: data
                });
              }
            })

          }
        }
      );
    });
  } catch (err) {
    next(err)
  }
};

var choosePackage = async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(`UPDATE customers SET type_property_id=${req.params.type_id}  WHERE id=${req.params.user_id}`, 
        function (err2, result, result1) {
        if (err2) {
          return next(new ErrorResponse(err, 400))
        }
        else {
          con.query(`SELECT * FROM package WHERE pack_type=${req.params.type_id}`, 
            function (err1, data, fields1) {
            if (err1) {
              return next(new ErrorResponse(err, 400))
            }
            else {
              res.status(200).json({
                success: true,
                msg: "find success",
    
                planlist: data
              });
            }
          })  
        }
         
    });
  });
  } catch (err) {
    next(err)
  }
};

var buypack = async (req, res, next) => {
  try {
    var userdata;
    var usertypepropertyid;
    const subscriptiondata = {
      user_id: req.body.user_id,
      subscription_id: req.body.subscrition_id,
      subscription_start_date: req.body.start_date,
      subscription_end_date: req.body.end_date,
      total_amount: req.body.total_amount,
      discountType: req.body.discountType,
      discountValue: req.body.discountValue,
      netAmount: req.body.netAmount,
      Status: "1"
    }
    const paymentData = req.body.paymentData;
    // const order_id=req.body.order_id

    var promouserdetail = [];
    var schoolo_promoter_user_commision;
    if (req.body.promocode_user_id) {
      User.findOne({ where: { id: req.body.user_id } })
        .then(userdata => {
          usertypepropertyid = userdata.type_property_id
          console.log("syam"+usertypepropertyid)
          con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`UPDATE signupuser_promocode_details SET promocode_use_status=?,status=?  WHERE user_id=?`, ["1", "1", req.body.user_id],
              function (err, result, fields) {
                if (err) {
                  return next(new ErrorResponse(err, 400))
                } else {
                  console.log(result)
                  con.query(`SELECT * FROM customers WHERE id=?`, [req.body.promocode_user_id], function (err, promouser, field) {
                    if (err) {
                      return next(new ErrorResponse(err, 400))
                    }
                    else {
                      promouserdetail.push(promouser[0])
                     
                      const promousertypeid = promouser[0].type_property_id
                      
                      console.log("ram"+promousertypeid)
                      con.query(`SELECT * FROM commision WHERE user_type=? AND 	forUser=?`, [promousertypeid, parseInt(usertypepropertyid)], function (err, commisiondetail, fields) {
                        if (err) {
                          return next(new ErrorResponse(err, 400))
                        }
                        else {
                          var commisionamount;
                          if (commisiondetail[0]?.commision_type === 1) {
                            commisionamount = commisiondetail[0].amount
                          }
                          else if (commisiondetail[0]?.commision_type === 2) {
                            const precentageamount = req.body.total_amount * commisiondetail[0].amount / 100;
                            commisionamount = precentageamount
                          }
                          else{
                            commisionamount = 0
                          }
                          addwalletcall(req.body.promocode_user_id, commisionamount)
                        }
                      })

                    }
                  })
                  var customerresults;
                  const addwalletcall = async (promouserid, commisionamount) => {
                    // console.log(result);
                    con.query('SELECT * FROM customers WHERE id=?', [req.body.user_id], function (err, customerresult, field) {
                      if (err) {
                        return next(new ErrorResponse(err, 400))
                      }
                      else {
                        console.log(customerresult)
                        // if (customerresult[0].type_property_id === '3') {
                        customerresults = customerresult;
                        const schoolpromoter_id = promouserdetail[0].promoter_code_user_id;
                        con.query(`SELECT * FROM customers WHERE id=?`, [schoolpromoter_id], function (err, schoolpromouserresult, fields) {
                          if (err) {
                            return next(new ErrorResponse(err, 400))
                          }
                          else {
                            const schoolpromouserid = schoolpromoter_id;
                            const schoolpromousertype_id = schoolpromouserresult[0].type_property_id
                            console.log(usertypepropertyid, schoolpromousertype_id)
                            con.query(`SELECT * FROM promoter_student_commision WHERE user_type=? AND forUser=?`, [schoolpromousertype_id, parseInt(usertypepropertyid)], function (errors, schoolopromousercommisiondetail, fields) {
                              if (errors) {
                                return next(new ErrorResponse(err, 400))
                              }
                              else {
                                if (schoolopromousercommisiondetail[0].commision_type === 1) {
                                  const school_promo_user_commisionamount = schoolopromousercommisiondetail[0].promoterstudentcommisionvalue;
                                  schoolo_promoter_user_commision = school_promo_user_commisionamount
                                  // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                  addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);
                                }
                                else {
                                  const percentageprice = req.body.total_amount * schoolopromousercommisiondetail[0].promoterstudentcommisionvalue / 100;
                                  const school_promo_user_commisionamount = percentageprice;
                                  schoolo_promoter_user_commision = school_promo_user_commisionamount

                                  addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);

                                  // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                }
                              }
                            })
                          }
                        })

                        // }
                      }
                    })
                    const addwalletschoolpromouser = async (schoolpromouserid, school_promo_user_commisionamount) => {
                      const callapi = await customerWalletServices.walletaddCreate(schoolpromouserid, school_promo_user_commisionamount);
                    }
                    const callapi = await customerWalletServices.walletaddCreate(promouserid, commisionamount);
                    //  console.log(callapi)
                    if (callapi.success === true) {
                      User.findOne({ where: { id: req.body.user_id } })
                        .then(custoer_result => {
                          console.log(custoer_result)
                          const subscriptiondataupdate = {
                            subscription_id: req.body.subscrition_id,
                            subscription_start_date: req.body.start_date,
                            subscription_end_date: req.body.end_date,
                            total_amount: req.body.total_amount,
                            discountType: req.body.discountType,
                            discountValue: req.body.discountValue,
                            netAmount: req.body.netAmount,
                            Status: "1"
                          }
                          let save_data = MembershipUser.update(
                            subscriptiondataupdate, { where: { id: custoer_result.subscription_id } }
                          )
                            .then(response => {
                              con.query(`UPDATE customers SET subscription_status=?,sub_exp_status=?, new_user_payment_status=?,status=?  WHERE id=? `, ["1","0", "1", "1", req.body.user_id],
                                function (err, subresult, fields) {
                                  if (err) {
                                    res.status(400).json({
                                      success: false,
                                      msg: 'subscription status not updated',
                                    })
                                  }
                                  else {
                                    console.log(response)
                                    const subscription_id = custoer_result.subscription_id
                                    con.query(`UPDATE signupuser_promocode_details SET buysubscriptiondetail_id=? , userdiscountvalue=? ,promocodeusercommision=? , school_promoter_commision=?  WHERE user_id=?`, [subscription_id, subscriptiondata.discountValue, commisionamount, schoolo_promoter_user_commision, req.body.user_id],
                                      function (err, result, fields) {
                                        if (err) {
                                          res.status(400).json({
                                            success: false,
                                            msg: 'signupuser_promocode_details status not updated',
                                          })
                                        }
                                        else {

                                          const paymentdatas = {
                                            // user_id:req.body.user_id,
                                            subscription_id: subscription_id,
                                            payment_getway_id: paymentData.payment_getway_id,
                                            pay_amount: paymentData.pay_amount,
                                            time: "",
                                            date: "",
                                            amount_refunded: paymentData.amount_refunded,
                                            contact: paymentData.contact,
                                            currency: paymentData.currency,
                                            description: paymentData.description,
                                            email: paymentData.email,
                                            international: paymentData.international,
                                            method: paymentData.method,
                                            payment_status: paymentData.payment_status,
                                          }
                                          PaymentDetail.update(
                                            paymentdatas, { where: { payment_getway_order_id: paymentData.payment_order_id } }
                                          )
                                            .then(paymentcreateresponse => {
                                              res.status(200).json({
                                                success: true,
                                                msg: 'success',
                                                result: callapi.result,
                                                // promocoderesponse: response,
                                                updatesub_status: subresult,
                                              })
                                            })
                                            .catch(err => {
                                              console.log(paymentData.payment_getway_id)
                                              console.log(err)
                                              res.status(400).json({
                                                success: false,
                                                msg: 'Paymentdetail not created!',
                                              })
                                            })

                                        }
                                      })

                                  }
                                })

                            })
                            .catch(err => {
                              return next(new ErrorResponse(err, 400))
                            })
                        })
                        .catch(err => {
                          return next(new ErrorResponse(err, 400))
                        })

                    }
                    else {
                      return next(new ErrorResponse("something error", 400))

                    }
                  }
                }
              }
            );
          });
        })
        .catch(err => {
          return next(new ErrorResponse(err, 400))
        })

    }
    else {
      res.json({
        success: false,
        msg: "promocode user id not found"
      })



      // let save_data = MembershipUser.create(
      //   subscriptiondata
      // )
      //   .then(response => {
      //     con.query(`UPDATE customers SET subscription_status=?  WHERE id=?`, ["1", req.body.user_id],
      //       function (err, subresult, fields) {
      //         if (err) {
      //           res.status(400).json({
      //             success: false,
      //             msg: 'subscription status not updated',
      //           })
      //         }
      //         else {
      //           console.log(response)
      //           res.status(200).json({
      //             success: true,
      //             msg: 'success',
      //             //  result: callapi.result,
      //             response: response,
      //             updatesub_status: subresult,
      //           })
      //         }
      //       })

      //   })
      //   .catch(err => {
      //     return next(new ErrorResponse(err, 400))
      //   })
    }
  } catch (err) {
    next(err)
  }
}
var findUserPromoCodeDetail = async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        `SELECT * FROM signupuser_promocode_details WHERE user_id=?`, [req.params.id, "0"],
        // AND promocode_use_status=?
        function (err, result, fields) {
          if (err) {
            return next(new ErrorResponse(err, 400))
          } else {
            console.log(result);
            var userdiscount = []
            if (result.length > 0) {
              const promocodeuser_id = result[0].promocode_userid;
              con.query(`SELECT * FROM customers where id=?`, [promocodeuser_id], function (errors, promouserdetail, fields) {
                if (errors) {
                  return next(new ErrorResponse(err, 400))
                }
                else {
                  console.log(promouserdetail[0].type_property_id)
                  if (promouserdetail.length > 0) {
                    const promoteruserttype_id = promouserdetail[0].type_property_id;
                    con.query(`SELECT * FROM discount WHERE user_type=? AND forUser=?`, [promoteruserttype_id, parseInt(req.params.type_id)], function (error, discount, fields1) {
                      if (error) {
                        return next(new ErrorResponse(err, 400))
                      }
                      else {
                        // console.log(discount)
                        userdiscount.push(discount[0])
                        con.query(`SELECT * FROM commision WHERE user_type=? AND forUser=?`, [promoteruserttype_id, parseInt(req.params.type_id)], function (err1, data, fields1) {
                          if (err) {
                            return next(new ErrorResponse(err, 400))
                          }
                          else {
                            console.log(userdiscount)

                            res.status(200).json({
                              success: true,
                              msg: "find success",
                              userpromodetail: result,
                              commisiondetail: data,
                              userdiscount: userdiscount
                            });
                          }
                        })
                      }
                    })
                  }
                }
              })
            }
            else {
              res.status(200).json({
                success: true,
                msg: "find success",
                userpromodetail: [],
                commisiondetail: [],
                userdiscount: userdiscount
              })
            }

          }
        }
      );
    });
  } catch (err) {
    next(err)
  }
}
var loginUserwithoutPassword = async (req, res, next) => {
  try {
    //  console.log(req.body);
    const username = req.body.email;
    // const password = req.body.password;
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
          const callsubcheck = async () => {
            const subsdata = await MembershipServices.validatesubscriptiondate(result[0].id)
            if (subsdata.success === true) {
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
              res.status(200).json({
                success: true,
                msg: "find user",
                result: result,
                token: token,
                subscription_status: '1'
              });
            }
            else {
              res.status(200).json({
                success: true,
                msg: "find user",
                result: result,
                token: token,
                subscription_status: '0'
              });
            }
          }
          callsubcheck()
        } else {
          return next(new ErrorResponse("User doesn't exists", 400))
        }
      })
      .catch((err) => {
        console.log(err)
        return next(new ErrorResponse("User doesn't exists", 400))
      });
  } catch (err) {
    res.json({
      msg: "Error",
    });
  }
};
var authcheck = async (req, res, next) => {
  try {
    console.log(req.user.id)
    if (req.user) {
      const callsubcheck = async () => {
        const subsdata = await MembershipServices.validatesubscriptiondate(req.user.id)
          .then(response => {
            if (response.success == true) {
              res.status(200).json({
                success: true,
                msg: 'user valid',
                subscription_status: '1',
                user: req.user.id
              });
            }
          })
          .catch(err => {
            res.status(200).json({
              success: true,
              msg: 'user valid',
              subscription_status: '0',
              user: req.user.id
            });
          })

      }
      callsubcheck()
    }
    else {
      return next(new ErrorResponse(err, 400))
    }
  }
  catch (err) {

  }
}
var FetchEarningHistory = async (req, res, next) => {
  try {
    //console.log(req.user.id)
    con.connect(function (err) {
      if (err) {
        return next(new ErrorResponse(err, 400))
      }
      else {
        const query = `SELECT cw.id,cw.wallet_amount,cw.user_id,c.name,c.promoter_code  FROM customer_wallets cw INNER JOIN customers c on (cw.user_id=c.id)`
        con.query(query, [req.params.user_id], function (err, userWallet, fields) {
          if (err) {
            return next(new ErrorResponse(err, 400))
          }
          else {
            //const qum = `SELECT d.id,d.user_id,d.promocode_userid,d.promocode_use_status,d.	promocodeusercommision,d.userdiscountvalue,d.created_at,c.name,c.type_property_id as user_type_property,c.type as usertype_value FROM signupuser_promocode_details d INNER JOIN customers c on (d.user_id=c.id)`
            const qum = `SELECT d.id,d.user_id,d.promocode_userid,d.promocode_use_status,d.	promocodeusercommision,d.userdiscountvalue,d.created_at,c.name,c.type_property_id as user_type_property,c.new_user_payment_status,c.status,c.type as usertype_value,
             m.subscription_start_date,m.subscription_end_date from  signupuser_promocode_details d
            LEFT JOIN customers c on d.user_id=c.id
            LEFT JOIN membershipUsers m on d.user_id=m.user_id 
            `
            con.query(qum, [req.params.user_id], function (errors, earninghistory, fields) {
              if (errors) {
                console.log(errors)
                return next(new ErrorResponse(errors, 400))
              }
              else {
                const data = earninghistory.filter(el => {
                  return el.promocode_userid === req.params.user_id && el.promocode_use_status === '1' && el.new_user_payment_status === '1'
                })
                data.sort(function (a, b) {
                  return new Date(b.created_at) - new Date(a.created_at);
                });
                res.status(200).send({
                  success: true,
                  msg: 'find success',
                  userWallet: userWallet.filter((el => {
                    return el.user_id === req.params.user_id
                  })),
                  earninghistory: data
                })
              }
            })

          }
        })
      }
    })

  }
  catch (err) {
    next(err)
  }
}
var FetchSubEarningHistory = async (req, res, next) => {
  try {
    const promocodeuser_id = req.body.promocodeuser_id;
    const schooluser_id = req.body.schooluser_id;
    con.connect(function (err) {
      if (err) {
        return next(new ErrorResponse(err, 400))
      }
      else {
        const qum = `SELECT d.school_promoter_commision,d.schoole_promoter_id,d.id,d.user_id,d.promocode_userid,d.promocode_use_status,d.	promocodeusercommision,d.userdiscountvalue,d.created_at,c.name FROM signupuser_promocode_details d INNER JOIN customers c on (d.user_id=c.id)`
        // const querys = `SELECT * FROM signupuser_promocode_details WHERE 	promocode_userid=?`
        con.query(qum, function (errors, earninghistory, fields) {
          if (errors) {
            return next(new ErrorResponse(err, 400))
          }
          else {
            res.status(200).send({
              success: true,
              msg: 'find success',
              earninghistory: earninghistory.filter(el => {
                return el.promocode_userid === schooluser_id && el.promocode_use_status === "1" && el.schoole_promoter_id === promocodeuser_id;
              })
            })
          }
        })
      }
    })

  }
  catch (err) {
    next(err)
  }
}
var CheckMembershipexpiry = async (req, res, next) => {
  try {
    const user_id = req.body.user_id;
    const validateapi = await MembershipServices.validatesubscription(user_id)
    console.log(validateapi)
    if (validateapi.success === true) {
      res.status(200).send({
        msg: 'Not expired plan',
        success: true,
      })
    }
    else if (validateapi.success === false) {
      const callfunction = await AuthServices.updateCustmoerSubscriptionstatus(user_id)
      res.status(200).send({
        msg: 'plan expired',
        success: true,
      })
    }
    else {
      res.status(200).send({
        msg: 'error',
        success: validateapi.result,
      })
    }
  }
  catch (err) {
    next(err)
  }
}
var RenewBuyPack = async (req, res, next) => {
  try {
    var usertypepropertyid;
    const signupuserpromodetaildata = {
      referpromocode: req.body.promocode_user_id,
    }

    User.findOne({ where: { id: req.body.user_id } })
      .then(userdata => {

        usertypepropertyid = userdata.type_property_id;
        const callfunction = async () => {
          console.log(usertypepropertyid, "user id")
          const user_id = req.body.user_id
          const callservice = await AuthServices.createsignupuserpromodetailafterrenew(signupuserpromodetaildata, user_id)
          console.log(callservice)
          if (callservice.success === true) {
            console.log(callservice.result)
            const signuppromodetail_id = callservice.result.id
            const subscriptiondata = {
              user_id: req.body.user_id,
              subscription_id: req.body.subscrition_id,
              subscription_start_date: req.body.start_date,
              subscription_end_date: req.body.end_date,
              total_amount: req.body.total_amount,
              discountType: req.body.discountType,
              discountValue: req.body.discountValue,
              netAmount: req.body.netAmount,
              Status: "1"
            }
            // const signupuserpromodetaildata={
            //   referpromocode:req.body.referpromocode,

            // }
            console.log(subscriptiondata)
            var promouserdetail = [];
            var schoolo_promoter_user_commision;
            if (req.body.promocode_user_id) {
              con.connect(function (err) {
                if (err) throw err;
                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(`UPDATE signupuser_promocode_details SET promocode_use_status=?  WHERE user_id=? AND id=?`, ["1", , req.body.user_id, signuppromodetail_id],
                  function (err, result, fields) {
                    if (err) {
                      return next(new ErrorResponse(err, 400))
                    } else {
                      console.log(result)
                      con.query(`SELECT * FROM customers WHERE id=?`, [req.body.promocode_user_id], function (err, promouser, field) {
                        if (err) {
                          return next(new ErrorResponse(err, 400))
                        }
                        else {
                          promouserdetail.push(promouser[0])
                          console.log(promouser)
                          const promousertypeid = promouser[0].type_property_id

                          con.query(`SELECT * FROM commision WHERE user_type=? AND forUser=?`, [promousertypeid, parseInt(usertypepropertyid)], function (err, commisiondetail, fields) {
                            if (err) {
                              return next(new ErrorResponse(err, 400))
                            }
                            else {

                              var commisionamount;
                              if (commisiondetail[0].commision_type === 1) {
                                commisionamount = commisiondetail[0].amount
                              }
                              else if (commisiondetail[0].commision_type === 2) {
                                const precentageamount = req.body.total_amount * commisiondetail[0].amount / 100;
                                commisionamount = precentageamount
                              }
                              addwalletcall(req.body.promocode_user_id, commisionamount)
                            }

                          })

                        }
                      })
                      const addwalletcall = async (promouserid, commisionamount) => {
                        // console.log(result);
                        con.query('SELECT * FROM customers WHERE id=?', [req.body.user_id], function (err, customerresult, field) {
                          if (err) {
                            return next(new ErrorResponse(err, 400))
                          }
                          else {
                            console.log(customerresult)
                            // if (customerresult[0].type_property_id === '3') {
                            const schoolpromoter_id = promouserdetail[0].promoter_code_user_id
                            con.query(`SELECT * FROM customers WHERE id=?`, [schoolpromoter_id], function (err, schoolpromouserresult, fields) {
                              if (err) {
                                return next(new ErrorResponse(err, 400))
                              }
                              else {
                                console.log(usertypepropertyid, "for_user", schoolpromouserresult[0].type_property_id, "school_user_promoid")

                                const schoolpromouserid = schoolpromoter_id;
                                const schoolpromousertype_id = schoolpromouserresult[0].type_property_id
                                con.query(`SELECT * FROM promoter_student_commision WHERE user_type=? AND forUser=?`, [schoolpromousertype_id, parseInt(usertypepropertyid)], function (errors, schoolopromousercommisiondetail, fields) {
                                  if (errors) {
                                    return next(new ErrorResponse(err, 400))
                                  }
                                  else {
                                    if (schoolopromousercommisiondetail[0].commision_type === 1) {
                                      const school_promo_user_commisionamount = schoolopromousercommisiondetail[0].promoterstudentcommisionvalue;
                                      schoolo_promoter_user_commision = school_promo_user_commisionamount
                                      // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                      addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);
                                    }
                                    else {
                                      const percentageprice = req.body.total_amount * schoolopromousercommisiondetail[0].promoterstudentcommisionvalue / 100;
                                      const school_promo_user_commisionamount = percentageprice;
                                      schoolo_promoter_user_commision = school_promo_user_commisionamount

                                      addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);

                                      // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                    }
                                  }
                                })
                              }
                            })

                          }
                          // }
                        })
                        const addwalletschoolpromouser = async (schoolpromouserid, school_promo_user_commisionamount) => {
                          const callapi = await customerWalletServices.walletaddCreate(schoolpromouserid, school_promo_user_commisionamount);

                        }
                        const callapi = await customerWalletServices.walletaddCreate(promouserid, commisionamount);
                        //  console.log(callapi)
                        if (callapi.success === true) {

                          let save_data = MembershipUser.create(
                            subscriptiondata
                          )
                            .then(response => {
                              con.query(`UPDATE customers SET subscription_status=?,sub_exp_status=?,subscription_id=?  WHERE id=? `, ["1", "0", response.id, req.body.user_id],
                                function (err, subresult, fields) {
                                  if (err) {
                                    res.status(400).json({
                                      success: false,
                                      msg: 'subscription status not updated',
                                    })
                                  }
                                  else {
                                    console.log(response)
                                    const subscription_id = response.id
                                    con.query(`UPDATE signupuser_promocode_details SET buysubscriptiondetail_id=? , userdiscountvalue=? ,promocodeusercommision=? , school_promoter_commision=?,promocode_use_status=?  WHERE user_id=? AND promocode_use_status=?`, [subscription_id, subscriptiondata.discountValue, commisionamount, schoolo_promoter_user_commision, "1", req.body.user_id, "0"],
                                      function (err, result, fields) {
                                        if (err) {
                                          res.status(400).json({
                                            success: false,
                                            msg: 'signupuser_promocode_details status not updated',
                                          })
                                        }
                                        else {
                                          const paymentdatas = {
                                            user_id: req.body.user_id,
                                            subscription_id: subscription_id,
                                            payment_getway_id: req.body.paymentData.payment_getway_id,
                                            pay_amount: req.body.paymentData.pay_amount,
                                            time: "",
                                            date: "",
                                            amount_refunded: req.body.paymentData.amount_refunded,
                                            contact: req.body.paymentData.contact,
                                            currency: req.body.paymentData.currency,
                                            description: req.body.paymentData.description,
                                            email: req.body.paymentData.email,
                                            international: req.body.paymentData.international,
                                            method: req.body.paymentData.method,
                                            payment_status: req.body.paymentData.payment_status,
                                          }
                                          PaymentDetail.update(
                                            paymentdatas, { where: { payment_getway_order_id: req.body.paymentData.payment_order_id } }
                                          )
                                            .then(paymentcreateresponse => {
                                              res.status(200).json({
                                                success: true,
                                                msg: 'success',
                                                result: callapi.result,
                                                promocoderesponse: response,
                                                updatesub_status: subresult,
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
                                })

                            })
                            .catch(err => {
                              return next(new ErrorResponse(err, 400))
                            })

                        }
                        else {
                          return next(new ErrorResponse("something error", 400))

                        }
                      }
                    }
                  }
                );
              });
            }
            else {
              return next(new ErrorResponse("promocode not defined", 400))
            }
          }
          else {
            return next(new ErrorResponse("error", 400))
          }
        }
        callfunction()

      })
      .catch(err => {
        return next(new ErrorResponse(err, 400))
      })


    // const subscriptiondata = {
    //   user_id: req.body.user_id,
    //   subscription_id: req.body.subscrition_id,
    //   subscription_start_date: req.body.start_date,
    //   subscription_end_date: req.body.end_date,
    //   total_amount: req.body.total_amount,
    //   discountType: req.body.discountType,
    //   discountValue: req.body.discountValue,
    //   netAmount: req.body.netAmount,
    //   Status: "1"
    // }
    // // const signupuserpromodetaildata={
    // //   referpromocode:req.body.referpromocode,

    // // }
    // console.log(subscriptiondata)
    // var promouserdetail = [];
    // var schoolo_promoter_user_commision;
    // if (req.body.promocode_user_id) {
    //   con.connect(function (err) {
    //     if (err) throw err;
    //     // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
    //     con.query(`UPDATE signupuser_promocode_details SET promocode_use_status=?  WHERE user_id=? AND status=?`, ["1","0",req.body.user_id],
    //       function (err, result, fields) {
    //         if (err) {
    //           return next(new ErrorResponse(err, 400))
    //         } else {
    //           console.log(result)
    //           con.query(`SELECT * FROM customers WHERE id=?`, [req.body.promocode_user_id], function (err, promouser, field) {
    //             if (err) {
    //               return next(new ErrorResponse(err, 400))
    //             }
    //             else {
    //               promouserdetail.push(promouser[0])
    //               console.log(promouser)
    //               const promousertypeid = promouser[0].type_property_id

    //               con.query(`SELECT * FROM commision WHERE user_type=?`, [promousertypeid], function (err, commisiondetail, fields) {
    //                 if (err) {
    //                   return next(new ErrorResponse(err, 400))
    //                 }
    //                 else {

    //                   var commisionamount;
    //                   if (commisiondetail[0].commision_type === 1) {
    //                     commisionamount = commisiondetail[0].amount
    //                   }
    //                   else if (commisiondetail[0].commision_type === 2) {
    //                     const precentageamount = req.body.total_amount * commisiondetail[0].amount / 100;
    //                     commisionamount = precentageamount
    //                   }
    //                   addwalletcall(req.body.promocode_user_id, commisionamount)
    //                 }

    //               })

    //             }
    //           })
    //           const addwalletcall = async (promouserid, commisionamount) => {
    //             // console.log(result);
    //             con.query('SELECT * FROM customers WHERE id=?', [req.body.user_id], function (err, customerresult, field) {
    //               if (err) {
    //                 return next(new ErrorResponse(err, 400))
    //               }
    //               else {
    //                 console.log(customerresult)
    //                 if (customerresult[0].type_property_id === '3') {
    //                   const schoolpromoter_id = promouserdetail[0].promoter_code_user_id
    //                   con.query(`SELECT * FROM customers WHERE id=?`, [schoolpromoter_id], function (err, schoolpromouserresult, fields) {
    //                     if (err) {
    //                       return next(new ErrorResponse(err, 400))
    //                     }
    //                     else {
    //                       const schoolpromouserid = schoolpromoter_id;
    //                       const schoolpromousertype_id = schoolpromouserresult[0].type_property_id
    //                       con.query(`SELECT * FROM promoter_student_commision WHERE user_type=?`, [schoolpromousertype_id], function (errors, schoolopromousercommisiondetail, fields) {
    //                         if (errors) {
    //                           return next(new ErrorResponse(err, 400))
    //                         }
    //                         else {
    //                           if (schoolopromousercommisiondetail[0].commision_type === 1) {
    //                             const school_promo_user_commisionamount = schoolopromousercommisiondetail[0].promoterstudentcommisionvalue;
    //                             schoolo_promoter_user_commision = school_promo_user_commisionamount
    //                             // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
    //                             addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);

    //                           }
    //                           else {
    //                             const percentageprice = req.body.total_amount * schoolopromousercommisiondetail[0].promoterstudentcommisionvalue / 100;
    //                             const school_promo_user_commisionamount = percentageprice;
    //                             schoolo_promoter_user_commision = school_promo_user_commisionamount

    //                             addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);

    //                             // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
    //                           }
    //                         }
    //                       })
    //                     }
    //                   })

    //                 }
    //               }
    //             })
    //             const addwalletschoolpromouser = async (schoolpromouserid, school_promo_user_commisionamount) => {
    //               const callapi = await customerWalletServices.walletaddCreate(schoolpromouserid, school_promo_user_commisionamount);

    //             }
    //             const callapi = await customerWalletServices.walletaddCreate(promouserid, commisionamount);
    //             //  console.log(callapi)
    //             if (callapi.success === true) {

    //               let save_data = MembershipUser.create(
    //                 subscriptiondata
    //               )
    //                 .then(response => {
    //                   con.query(`UPDATE customers SET subscription_status=?,sub_exp_status=?  WHERE id=?`, ["1","1", req.body.user_id],
    //                     function (err, subresult, fields) {
    //                       if (err) {
    //                         res.status(400).json({
    //                           success: false,
    //                           msg: 'subscription status not updated',
    //                         })
    //                       }
    //                       else {
    //                         console.log(response)
    //                         const subscription_id = response.id
    //                         con.query(`UPDATE signupuser_promocode_details SET buysubscriptiondetail_id=? , userdiscountvalue=? ,promocodeusercommision=? , school_promoter_commision=?  WHERE user_id=?`, [subscription_id, subscriptiondata.discountValue, commisionamount, schoolo_promoter_user_commision, req.body.user_id],
    //                           function (err, result, fields) {
    //                             if (err) {
    //                               res.status(400).json({
    //                                 success: false,
    //                                 msg: 'signupuser_promocode_details status not updated',
    //                               })
    //                             }
    //                             else {
    //                               res.status(200).json({
    //                                 success: true,
    //                                 msg: 'success',
    //                                 result: callapi.result,
    //                                 promocoderesponse: response,
    //                                 updatesub_status: subresult,
    //                               })
    //                             }
    //                           })

    //                       }
    //                     })

    //                 })
    //                 .catch(err => {
    //                   return next(new ErrorResponse(err, 400))
    //                 })

    //             }
    //             else {
    //               return next(new ErrorResponse("something error", 400))

    //             }
    //           }
    //           // addwalletcall()
    //           // con.query(`UPDATE signupuser_promocode_details SET promocode_use_status=?  WHERE user_id=?`,["1",req.body.user_id],
    //           // function(err1,data,fields1){
    //           //   if(err){
    //           //     return next(new ErrorResponse(err, 400)) 
    //           //   }
    //           //   else{
    //           //     res.status(200).json({
    //           //       success:true,
    //           //       msg: "find success",
    //           //       result: result,
    //           //       planlist:data
    //           //     });
    //           //   }
    //           // })

    //         }
    //       }
    //     );
    //   });
    // }
    // else {
    //   let save_data = MembershipUser.create(
    //     subscriptiondata
    //   )
    //     .then(response => {
    //       con.query(`UPDATE customers SET subscription_status=?  WHERE id=?`, ["1", req.body.user_id],
    //         function (err, subresult, fields) {
    //           if (err) {
    //             res.status(400).json({
    //               success: false,
    //               msg: 'subscription status not updated',
    //             })
    //           }
    //           else {
    //             console.log(response)
    //             res.status(200).json({
    //               success: true,
    //               msg: 'success',
    //               //  result: callapi.result,
    //               response: response,
    //               updatesub_status: subresult,
    //             })
    //           }
    //         })

    //     })
    //     .catch(err => {
    //       return next(new ErrorResponse(err, 400))
    //     })
    // }
  } catch (err) {
    next(err)
  }
}

var Createsignupuser_promocode_details = async (req, res, next) => {
  try {
    const signupuserpromodetaildata = {
      referpromocode: req.body.referpromocode,
    }
    const user_id = req.body.user_id
    const callservice = await AuthServices.createsignupuserpromodetail(req, res, next, signupuserpromodetaildata, user_id)
    console.log(callservice)
    if (callservice.success === true) {
      res.status(200).json({
        success: true,
        msg: 'create detail'
      })
    }
    else {
      return next(new ErrorResponse("error", 400))
    }
  }
  catch (err) {
    next(err)
  }
}

var updatebyupack = async (req, res, next) => {
  try {
    const email = req.body.email;
    var userdata;
    if (email) {
      // , new_user_payment_status: "0"
      User.findOne({
        where: {
          [Op.and]: [{ email: email }, { new_user_payment_status: "0" }],
        }
      }).then(emailuserdata => {
        // console.log(emailuserdata)
        if (emailuserdata === null) {
          return next(new ErrorResponse('Pending Paid not find for this User', 400))
        }
        con.connect(function (err) {
          if (err) throw err;
          const query = "SELECT * FROM package where pack_type=?";
          con.query(query, [parseInt(emailuserdata.type_property_id)], function (err, packresult, fields) {
            if (err) {
              return next(new ErrorResponse(err, 400))
            }
            else {
              if (packresult.length > 0) {
                PaymentDetail.findOne({ where: { user_id: emailuserdata.id } })
                  .then(paymentres => {
                    // console.log(paymentres.payment_getway_order_id)
                    const payment_order_id = paymentres.payment_getway_order_id;
                    var instance = new Razorpay({ key_id: 'rzp_test_7pErzZ5nEvMQzQ', key_secret: 'q1yngQakdNdQzRHJqxPwyBU8' })
                    instance.orders.fetchPayments(payment_order_id)
                      .then(razerpaypyemntres => {
                        // console.log(razerpaypyemntres)
                        if (razerpaypyemntres.items.length > 0) {
                          /// update payment succestable database
                          payment_desc = razerpaypyemntres.items[0];

                          // console.log(paymentData,subscriptiondata)
                          var promouserdetail = [];
                          var schoolo_promoter_user_commision;
                          //  if (req.body.promocode_user_id) {
                          User.findOne({ where: { id: emailuserdata.id } })
                            .then(userdata => {
                              usertypepropertyid = userdata.type_property_id
                              con.connect(function (err) {
                                if (err) throw err;
                                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                                con.query(`UPDATE signupuser_promocode_details SET promocode_use_status=?,status=?  WHERE user_id=?`, ["1", "1", emailuserdata.id],
                                  function (err, result, fields) {
                                    if (err) {
                                      return next(new ErrorResponse(err, 400))
                                    } else {
                                      // console.log(result)
                                      con.query(`SELECT * FROM customers WHERE id=?`, [emailuserdata.promoter_code_user_id], function (err, promouser, field) {
                                        if (err) {
                                          return next(new ErrorResponse(err, 400))
                                        }
                                        else {
                                          promouserdetail.push(promouser[0])
                                          // console.log(promouser)
                                          const promousertypeid = promouser[0].type_property_id
                                          promousertypeid
                                          con.query(`SELECT * FROM commision WHERE user_type=? AND 	forUser=?`, [promousertypeid, parseInt(usertypepropertyid)], function (err, commisiondetail, fields) {
                                            if (err) {
                                              return next(new ErrorResponse(err, 400))
                                            }
                                            else {
                                              var commisionamount;
                                              if (commisiondetail[0].commision_type === 1) {
                                                commisionamount = commisiondetail[0].amount
                                              }
                                              else if (commisiondetail[0].commision_type === 2) {
                                                const precentageamount = req.body.total_amount * commisiondetail[0].amount / 100;
                                                commisionamount = precentageamount
                                              }
                                              addwalletcall(req.body.promocode_user_id, commisionamount)
                                            }
                                          })

                                        }
                                      })
                                      var customerresults;
                                      const addwalletcall = async (promouserid, commisionamount) => {
                                        // console.log(result);
                                        con.query('SELECT * FROM customers WHERE id=?', [req.body.user_id], function (err, customerresult, field) {
                                          if (err) {
                                            return next(new ErrorResponse(err, 400))
                                          }
                                          else {
                                            // console.log(customerresult)
                                            // if (customerresult[0].type_property_id === '3') {
                                            customerresults = customerresult;
                                            const schoolpromoter_id = promouserdetail[0].promoter_code_user_id;
                                            con.query(`SELECT * FROM customers WHERE id=?`, [schoolpromoter_id], function (err, schoolpromouserresult, fields) {
                                              if (err) {
                                                return next(new ErrorResponse(err, 400))
                                              }
                                              else {
                                                const schoolpromouserid = schoolpromoter_id;
                                                const schoolpromousertype_id = schoolpromouserresult[0].type_property_id
                                                console.log(usertypepropertyid, schoolpromousertype_id)
                                                con.query(`SELECT * FROM promoter_student_commision WHERE user_type=? AND forUser=?`, [schoolpromousertype_id, parseInt(usertypepropertyid)], function (errors, schoolopromousercommisiondetail, fields) {
                                                  if (errors) {
                                                    return next(new ErrorResponse(err, 400))
                                                  }
                                                  else {
                                                    if (schoolopromousercommisiondetail[0].commision_type === 1) {
                                                      const school_promo_user_commisionamount = schoolopromousercommisiondetail[0].promoterstudentcommisionvalue;
                                                      schoolo_promoter_user_commision = school_promo_user_commisionamount
                                                      // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                                      addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);
                                                    }
                                                    else {
                                                      const percentageprice = req.body.total_amount * schoolopromousercommisiondetail[0].promoterstudentcommisionvalue / 100;
                                                      const school_promo_user_commisionamount = percentageprice;
                                                      schoolo_promoter_user_commision = school_promo_user_commisionamount

                                                      addwalletschoolpromouser(schoolpromouserid, school_promo_user_commisionamount);

                                                      // addwalletcall(schoolpromouserid,school_promo_user_commisionamount)
                                                    }
                                                  }
                                                })
                                              }
                                            })
                                          }
                                        })
                                        const addwalletschoolpromouser = async (schoolpromouserid, school_promo_user_commisionamount) => {
                                          console.log("schoolpromouserid" + schoolpromouserid)
                                          console.log("promouserid" + emailuserdata.promoter_code_user_id)

                                          const callapi = await customerWalletServices.walletaddCreate(schoolpromouserid, school_promo_user_commisionamount);
                                        }
                                        const callapi = await customerWalletServices.walletaddCreate(emailuserdata.promoter_code_user_id, commisionamount);
                                        //  console.log(callapi)
                                        if (callapi.success === true) {
                                          User.findOne({ where: { id: emailuserdata.id } })
                                            .then(custoer_result => {
                                              var today = moment().format('l');
                                              var next = moment().add(parseInt(packresult[0].days), 'days').calendar();
                                              const subscriptiondataupdate = {
                                                // user_id: emailuserdata.id,
                                                subscription_id: emailuserdata.subscription_id,
                                                subscription_start_date: today,
                                                subscription_end_date: next,
                                                total_amount: parseFloat(packresult[0].sales_price),
                                                discountType: 0,
                                                discountValue: (parseFloat(packresult[0].sales_price)) - (parseFloat(payment_desc.amount) / 100),
                                                netAmount: parseFloat(payment_desc.amount) / 100,
                                                Status: "1"
                                              }
                                              let save_data = MembershipUser.update(
                                                subscriptiondataupdate, { where: { id: custoer_result.subscription_id } }
                                              )
                                                .then(response => {
                                                  con.query(`UPDATE customers SET subscription_status=?, new_user_payment_status=?,status=?  WHERE id=? `, ["1", "1", "1", emailuserdata.id],
                                                    function (err, subresult, fields) {
                                                      if (err) {
                                                        res.status(400).json({
                                                          success: false,
                                                          msg: 'subscription status not updated',
                                                        })
                                                      }
                                                      else {
                                                        // console.log(custoer_result)
                                                        const subscription_id = custoer_result.subscription_id

                                                        con.query(`UPDATE signupuser_promocode_details SET buysubscriptiondetail_id=? , userdiscountvalue=? ,promocodeusercommision=? , school_promoter_commision=?  WHERE user_id=?`, [subscription_id, subscriptiondataupdate.discountValue, commisionamount, schoolo_promoter_user_commision, custoer_result.id],
                                                          function (err, result, fields) {
                                                            if (err) {
                                                              res.status(400).json({
                                                                success: false,
                                                                msg: 'signupuser_promocode_details status not updated',
                                                              })
                                                            }
                                                            else {
                                                              const paymentdatas = {
                                                                // user_id: emailuserdata.user_id,
                                                                subscription_id: subscription_id,
                                                                payment_getway_id: payment_desc.id,
                                                                pay_amount: payment_desc.amount / 100,
                                                                time: "",
                                                                date: "",
                                                                amount_refunded: payment_desc.amount_refunded,
                                                                contact: payment_desc.contact,
                                                                currency: payment_desc.currency,
                                                                description: payment_desc.description,
                                                                email: payment_desc.email,
                                                                international: payment_desc.international,
                                                                method: payment_desc.method,
                                                                payment_status: payment_desc.status,
                                                              }
                                                              PaymentDetail.update(
                                                                paymentdatas, { where: { payment_getway_order_id: payment_desc.order_id } }
                                                              )
                                                                .then(paymentcreateresponse => {
                                                                  res.status(200).json({
                                                                    success: true,
                                                                    msg: 'Payment Detail Update success',
                                                                  })
                                                                })
                                                                .catch(err => {
                                                                  // console.log(payment_desc.id)
                                                                  // console.log(err)
                                                                  res.status(400).json({
                                                                    success: false,
                                                                    msg: 'Paymentdetail not created!',
                                                                  })
                                                                })

                                                            }
                                                          })

                                                      }
                                                    })

                                                })
                                                .catch(err => {
                                                  return next(new ErrorResponse(err, 400))
                                                })
                                            })
                                            .catch(err => {
                                              return next(new ErrorResponse(err, 400))
                                            })

                                        }
                                        else {
                                          return next(new ErrorResponse("something error", 400))

                                        }
                                      }
                                    }
                                  }
                                );
                              });
                            })
                            .catch(err => {
                              return next(new ErrorResponse(err, 400))
                            })

                          // }
                          // else {
                          //   res.json({
                          //     success: false,
                          //     msg: "promocode user id not found"
                          //   })
                          // }
                        }
                        else {
                          return next(new ErrorResponse('Razerpay payment Not Success for this user', 400))
                        }
                      })
                      .catch(err => {
                        return next(new ErrorResponse('Razerpay payment detail Not Found', 400))
                      })
                  })
                  .catch(err => {
                    return next(new ErrorResponse('payment Detail Not find for this User', 400))
                  })

              }
              else {
                return next(new ErrorResponse('Something Error', 400))
              }

            }
          });
        })
      })
        .catch(err => {
          return next(new ErrorResponse(err, 400))
        })
    }
    else {
      return next(new ErrorResponse("Email id  is required", 400))

    }

  } catch (err) {
    next(err)
  }
}
var findpromoVideoLink = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      msg: 'success',
      videolonk: 'https://youtu.be/0m2T00iGmiE'
      // videolonk:"https://youtu.be/hmLekgH6_SA"
    })
  }
  catch (err) {
    next(err)
  }
}

module.exports = {
  addUser,
  loginUser,
  finduser,
  updateuserDetail,
  updateUserPassword,
  finduserByemailid,
  GetUserType,
  walletadd, GetUserTypeList, findpromocode, finduserwithsubscriptionlist, findUserPromoCodeDetail,
  buypack, loginUserwithoutPassword, authcheck, FetchEarningHistory,
  FetchSubEarningHistory, CheckMembershipexpiry, RenewBuyPack, Createsignupuser_promocode_details,
  updatebyupack, findpromoVideoLink,choosePackage
};



// PaymentDetail.findOne({ where: { user_id: userdata.id } })
// .then(paymentdetail => {
//   const payment_order_id = paymentdetail.payment_getway_order_id;
//   var payment_id;
//   var instance = new Razorpay({ key_id: 'rzp_test_NTUApKhP60iVPN', key_secret: 'zh0cp6wWN1fnH2yrks88YVSA' })
//   instance.orders.fetchPayments(payment_order_id)
//     .then(rese => {
//       if (rese.length > 0) {
//         payment_desc = rese.items[0];
//         const paymentData = {
//           pay_amount: payment_desc.amount,
//           amount_refunded: payment_desc.amount_refunded,
//           contact: payment_desc.contact,
//           currency: payment_desc.currency,
//           description: payment_desc.description,
//           email: payment_desc.email,
//           international: payment_desc.international,
//           method: payment_desc.method,
//           payment_order_id: payment_desc.order_id,
//           payment_getway_id: payment_desc.id
//         }
//         const userdata = emailuserdata;
//         var usertypepropertyid;
//         const subscriptiondata = {
//           user_id: emailuserdata.id,
//           subscription_id: emailuserdata.subscrition_id,
//           subscription_start_date: req.body.start_date,
//           subscription_end_date: req.body.end_date,
//           total_amount: req.body.total_amount,
//           discountType: req.body.discountType,
//           discountValue: req.body.discountValue,
//           netAmount: parseFloat(payment_desc.netAmount) / 100,
//           Status: "1"
//         }
//         // const paymentData=req.body.paymentData;
//         // const order_id=req.body.order_id



