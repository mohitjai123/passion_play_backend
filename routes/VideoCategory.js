var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
const con = require('../config/db_config');

// var con = mysql.createConnection({
//     host: "localhost",
//     user: "kidzjoy_root",
//     password: "kidsflixx@786$",
//     database: "kidzjoy_kidsflixx"
// });
// var con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "Test@12345",
//     database: "kidsflixx"
//   });
router.get('/videocategory', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT * FROM categories", function (err, result, fields) { 
           if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
            console.log(result);
            res.send({
                msg:'list find success',
                result:result
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'something error'
        })
    }   
})
router.get('/uploadvideocategory', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM categories`, function (err, result, fields) { 
           if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
            console.log(result);
            res.send({
                msg:'list find success',
                result:result.filter(el=>{
                    return el.id==1
                })
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'something error'
        })
    }
})


module.exports = router;

