var db = require("../config/database");
var mysql = require("mysql2");
const express = require('express');
const router = express.Router();
const moment = require('moment');
const con = require('../config/db_config');

const User = db.customer;
var bcrypt = require("bcryptjs");
const saltRounds = 10;
var db = require("../config/database");
const MembershipUser = db.membershipUser;


// var con = mysql.createConnection({
//   host: "localhost",
//   user: "kidzjoy_root",
//   password: "kidsflixx@786$",
//   database: "kidzjoy_kidsflixx"
// });

router.post('/CreateMemberShipUser', async (req, res) => {
  try {
    const bodyData = {
      user_id: req.body.user_id,
      subscription_id: req.body.subscrition_id,
      subscription_start_date: req.body.start_date,
      subscription_end_date: req.body.end_date
    }
    let data = await MembershipUser.create(
      bodyData
    )
      .then((response) => {
        res.json({
          msg: "membership User Create",
          result: response,
        });
      })
      .catch((err) => {
        res.json({
          msg: "membership User Not Create",
          err: err,
        });
      });
    await data.save();




  }
  catch (err) {
    res.json({
      msg: 'Error',
      err: err
    })
  }

})

router.post('/validate_subscription_date', async (req, res) => {
  const user_id = req.body.user_id
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT * FROM membershipUsers WHERE user_id=${user_id}`

        , function (err, result, fields) {


          if (err) {
            res.send({
              msg: 'list empty',
              err: err
            })
          }
          else {
            if (result.length > 0) {
              var today = moment().format('l')
              result.forEach((el) => {
                const dateresult = moment(today).isBetween(el.subscription_start_date, el.subscription_end_date)
                if (dateresult === true) {
                  if (dateresult === true) {
                    res.send({
                      msg: 'list find success',
                      result: result,
                      resultvalue: dateresult,
                      ms:'good'
                    })
                  }
                  else {
                    res.send({
                      msg: 'list find success',
                      result: result,
                      resultvalue: false
                    })
                  }
                }
                else {
                  
                  var startdate = moment(today)
                    .isSame(el.subscription_start_date)
                    var end_date = moment(today)
                    .isSame(el.subscription_end_date)
                    if(startdate==true || end_date==true){
                      res.send({
                        msg: 'list find success',
                        result: result,
                        resultvalue: true,
                        ms:'good1'

                      })
                    }

                }
              })
            }
            else {
              res.send({
                msg: 'User Not Find!',
                result: result,
              })
            }


          }

        });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.send({
      msg: 'list empty',
      err: err
    })
  }
})

module.exports = router;

