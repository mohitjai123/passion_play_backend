var mysql = require("mysql2");
const express = require("express");
const router = express.Router();
const con = require('../config/db_config');

// var con = mysql.createConnection({
//   host: "localhost",
//   user: "kidzjoy_root",
//   password: "kidsflixx@786$",
//   database: "kidzjoy_kidsflixx"
// });

router.get("/get_subscriptionPlanList", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query("SELECT * FROM package", function (err, result, fields) {
        if (err) {
          res.send({
            msg: "err",
            err: err,
          });
        } else {
          console.log(result);
          if (result.length > 0) {
            res.send({
              msg: "list find success",
              result: result,
            });
          } else {
            res.send({
              msg: "List Empty",
            });
          }
        }
      });
    });
  } catch (err) {
    res.send({
      msg: "something error",
      err: err,
    });
  }
});
module.exports = router;
