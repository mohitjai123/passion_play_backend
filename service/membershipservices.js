const con = require('../config/db_config');
var db = require("../config/database");
var CustomerWallet = db.customer_wallet;
const jwt = require("jsonwebtoken");
const User = db.customer;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var ErrorResponse = require('../utils/errorResponse');
var moment = require('moment');

// const Customer = db.customer;
var MembershipServices = {

  validatesubscriptiondate: function (user_id) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err) throw err;
        con.query(
          `SELECT * FROM membershipUsers WHERE user_id=${user_id} AND Status='1' `

          , function (err, result, fields) {
            if (err) {
              return reject({ success: false, resultvalue: false })
            }
            else {
              if (result.length > 0) {
                console.log(result)
                const updatemambershipstatus = () => {
                  const querys = 'UPDATE membershipUsers SET Status=? WHERE user_id=? AND Status=?'
                  con.query(querys, ["0", user_id, "1"], function (errors, results) {
                    if (err) {

                    }
                    else {
                      console.log(results)
                    }
                  })
                }
                var today = moment().format('l')
                result.forEach((el) => {
                  const dateresult = moment(today).isBetween(el.subscription_start_date, el.subscription_end_date)
                  if (dateresult === true) {
                    if (dateresult === true) {
                      resolve({ success: true, resultvalue: dateresult })
                      //   res.send({
                      //     msg: 'list find success',
                      //     result: result,
                      //     resultvalue: dateresult,
                      //   })
                    }
                    else {
                      updatemambershipstatus()
                      return reject({ success: false, resultvalue: false })
                    }
                  }
                  else {

                    var startdate = moment(today)
                      .isSame(el.subscription_start_date)
                    var end_date = moment(today)
                      .isSame(el.subscription_end_date)
                    if (startdate == true || end_date == true) {
                      resolve({ success: true, resultvalue: true })

                      // res.send({
                      //   msg: 'list find success',
                      //   result: result,
                      //   resultvalue: true,
                      //   ms:'good1'

                      // })
                    }
                    else {
                      updatemambershipstatus()
                      return reject({ success: false, resultvalue: false, expired: "yes" })
                    }

                  }
                })
              }
              else {
                return reject({ success: false, resultvalue: false })
              }


            }

          });

      });


    });

  },
  findtableusermembership: function (id) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err) throw err;
        const query = "SELECT * FROM membershipUsers WHERE user_id=?";
        con.query(query, [id], function (err, result, fields) {
          if (err) {
            return reject({ success: false, result: err })
          }
          else {
            if (result.length > 0) {
              resolve({ success: true, result: result })
            }
            else {
              reject({ success: false, result: err })
            }

          }
        });
      })
    });
  },
  validatesubscription: function (user_id) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err){
          return reject({ success: "error", result: err })
        }
        con.query(
          `SELECT * FROM membershipUsers WHERE user_id=${user_id} AND Status='1' `

          , function (err, result, fields) {
            if (err) {
              return reject({ success: "error", result: err })
            }
            else {
              if (result.length > 0) {
                console.log(result)
                const updatemambershipstatus = () => {
                  const querys = 'UPDATE membershipUsers SET Status=? WHERE user_id=? AND Status=?'
                  con.query(querys, ["0", user_id, "1"], function (errors, results) {
                    if (err) {
                      return reject({ success: "error", result: err })
                    }
                    else {
                      console.log(results)
                    }
                  })
                }
                var today = moment().format('l')
                result.forEach((el) => {
                  const dateresult = moment(today).isBetween(el.subscription_start_date, el.subscription_end_date)
                  if (dateresult === true) {
                    if (dateresult === true) {
                      resolve({ success: true, result: 'not expired' })

                    }
                    else {
                      updatemambershipstatus()
                       resolve({ success: false, result: 'expired' })
                    }
                  }
                  else {

                    var startdate = moment(today)
                      .isSame(el.subscription_start_date)
                    var end_date = moment(today)
                      .isSame(el.subscription_end_date)
                    if (startdate == true || end_date == true) {
                      resolve({ success: true, result: 'not expired' })
                    }
                    else {
                      updatemambershipstatus()
                       resolve({ success: false, result: "expired" })
                    }

                  }
                })
              }
              else {
                console.log(result)
                return resolve({ success: "error", result: "data empty" })
              }


            }

          });

      });


    });

  },
  Createmembership: function (id) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err) throw err;
        const query =`INSERT INTO membershipusers (membershipusers, Status)
        VALUES (${id},'0')`;
        con.query(query, function (err, result, fields) {
          if (err) {
            return reject({ success: false, result: err })
          }
          else {
            if (result.length > 0) {
              resolve({ success: true, result: result })
            }
            else {
              reject({ success: false, result: err })
            }

          }
        });
      })
    });
  },
  newvalidatesubscriptiondate: function (user_id) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err) throw err;
        con.query(
          `SELECT * FROM membershipUsers WHERE id=${user_id}`

          , function (err, result, fields) {
            if (err) {
              return reject({ success: false, resultvalue: false })
            }
            else {
              if (result.length > 0) {
                console.log(result)
                const updatemambershipstatus = () => {
                  const querys = 'UPDATE membershipUsers SET Status=? WHERE id=? AND Status=?'
                  con.query(querys, ["0", user_id, "1"], function (errors, results) {
                    if (err) {

                    }
                    else {
                      console.log(results)
                    }
                  })
                }
                var today = moment().format('l')
                result.forEach((el) => {
                  const dateresult = moment(today).isBetween(el.subscription_start_date, el.subscription_end_date)
                  if (dateresult === true) {
                    if (dateresult === true) {
                      resolve({ success: true, resultvalue: dateresult })
                      //   res.send({
                      //     msg: 'list find success',
                      //     result: result,
                      //     resultvalue: dateresult,
                      //   })
                    }
                    else {
                      updatemambershipstatus()
                      return reject({ success: false, resultvalue: false })
                    }
                  }
                  else {

                    var startdate = moment(today)
                      .isSame(el.subscription_start_date)
                    var end_date = moment(today)
                      .isSame(el.subscription_end_date)
                    if (startdate == true || end_date == true) {
                      resolve({ success: true, resultvalue: true })

                      // res.send({
                      //   msg: 'list find success',
                      //   result: result,
                      //   resultvalue: true,
                      //   ms:'good1'

                      // })
                    }
                    else {
                      updatemambershipstatus()
                      return reject({ success: false, resultvalue: false, expired: "yes" })
                    }

                  }
                })
              }
              else {
                return reject({ success: false, resultvalue: false })
              }


            }

          });

      });


    });

  },
  

}
module.exports = MembershipServices;