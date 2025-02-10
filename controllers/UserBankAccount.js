var db = require("../config/database");
var ErrorResponse = require('../utils/errorResponse');
var UserAccount = db.bank_account_detail;
var bcrypt = require("bcryptjs");
const AuthServices = require('../service/authservices');
const con = require('../config/db_config');
const saltRounds = 10;


var AddAccountDetail = async (req, res, next) => {
  try {
    const user_id = req.body.user_id;
    const account_holder_name = req.body.account_holder_name;
    const account_no = req.body.account_no;
    const ifsc_code = req.body.ifsc_code;
    const bank_name = req.body.bank_name;
    const branchname=req.body.branchname ;
    if (user_id && account_holder_name && account_no && ifsc_code && bank_name) {
      const createdata = {
        user_id: user_id,
        account_holder_name: account_holder_name,
        account_no: account_no,
        ifsc_code: ifsc_code,
        bank_name: bank_name,
        branchname :branchname 
      }
      let save_data = await UserAccount.create(
        createdata
      )
        .then(response => {
          console.log(response)
          res.status(200).json({
            success: true,
            msg: 'Create Detail',
            result: response
          })
        })
        .catch(err => {
          return next(new ErrorResponse(err, 400))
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
var getUserBankList = async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      const query = "SELECT * FROM bank_account_details where user_id=?";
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
var EditAccountDetail = async (req, res, next) => {
  try {
    const ac_holder_name = req.body.account_holder_name;
    const ac_number = req.body.account_no;
    const ifsc_code = req.body.ifsc_code;
    const bank_name = req.body.bank_name;
    const branchname = req.body.branchname;

    con.connect(function (err) {
      if (err) throw err;
      // const querys='SELECT * FROM bank_account_details WHERE account_no =?'
      // con.query(querys,[ac_number],function(error,results,fields){
      //   if(err){
      //     return next(new ErrorResponse(err, 400))
      //   }
      //   else{
      //     console.log(results)
      //   }
      // })
      const query = "UPDATE bank_account_details SET account_holder_name=? ,account_no=?, ifsc_code=?,bank_name=?,branchname=? WHERE id=?";
      con.query(query, [ac_holder_name, ac_number, ifsc_code, bank_name, branchname,req.body.id], function (err, result, fields) {
        if (err) {
          return next(new ErrorResponse(err, 400))
        }
        else {
          res.status(200).json({
            success: true,
            msg: 'Edit Success',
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


var DeleteAccountDetailTable = async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      const query = "DELETE FROM bank_account_details where id=?";
      con.query(query, [req.params.id], function (err, result, fields) {
        if (err) {
          return next(new ErrorResponse(err, 400))
        }
        else {
          res.status(200).json({
            success: true,
            msg: 'Delete Success',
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
  AddAccountDetail, getUserBankList, EditAccountDetail, DeleteAccountDetailTable
}
