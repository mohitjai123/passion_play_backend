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
router.post('/videosubcategorycontenttype', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
               const filterresult=result.filter(el=>{
                   return el.subcate_id==req.body.subcategory_id

               })
            console.log(result);
            res.send({
                msg:'list find success',
                result:filterresult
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

router.post('/videocontenttypebyvideoiid/:id', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT a.id, a.video_id, a.user_id, a.category_id, a.subcategory_id, a.contenttype_id, b.name  FROM videoUploadContentTypes a JOIN content_type b ON a.contenttype_id = b.id;", function (err, result) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
               const filterresult=result.filter(el=>{
                   return el.video_id==req.params.id

               })
            console.log(result);
            res.send({
                msg:'list find success',
                result:filterresult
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

