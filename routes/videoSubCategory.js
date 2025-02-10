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
router.get('/videoSubcategory', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
        //   subcategory.id,subcategory.name,subcategory.category_id,categories.name,subcategory.status
        //    con.query("SELECT * FROM subcategory INNER JOIN categories ON subcategory.category_id = categories.id", function (err, result) { 
            con.query("SELECT a.id, a.name, a.category_id, b.description FROM subcategory a JOIN categories b ON a.category_id = b.id;", function (err, result) { 
   
        if (err){  
            res.send({
                msg:'Error'+err   
            })
           }
           else{
            console.log(result);
            res.send({
                msg:'List Successfull',
                result:result
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'Error'+err
        })
    }
})
router.get('/getsubCategoryListbbycatid/:id', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM subcategory WHERE category_id=${req.params.id}`, function (err, result, fields) { 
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
// find subcategorylist by category id
router.post('/getsubCategoryListbbycatid/:id', async (req, res) => {
    try{
        let data = await SubCategory.findAll({
            where:{
                category_name:req.params.id
            }
        })
        if(data.length>0){
            res.json({
                msg:'subcategory list  find success',
                data:data
            })
        }
        else{
            res.json({
                msg:'list empty',

            })
        }
    }
    catch(err) {
        res.json({
            msg:'something error'
        })
    }
})

module.exports = router;

