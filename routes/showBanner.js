var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
var checkAuth = require('./middleware/verifyAuth')
const con = require('../config/db_config');

// var con = mysql.createConnection({
//     host: "localhost",
//     user: "kidzjoy_root",
//     password: "kidsflixx@786$",
//     database: "kidzjoy_kidsflixx"
// });

router.get('/getshowBannerlist', async (req, res,next) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT a.id, a.category_id,a.status as showbannerstatus, a.subcategory_id,a.video_id as showid,a.heading,a.description,a.image,a.image_path, a.video, a.video_path, b.title as showtitle,b.status as showstatus, b.subcategory_id as showsubcategoryid,b.image_path as showbannerimagepath FROM admin_banner_upload a JOIN admin_show_table b ON a.video_id=b.id;", function (err, result, fields) { 
                if (err){
            res.status(404).send({
                msg:'Invalid Response',
                result:err
            })
           }
           else{
           
            res.status(200).send({
                msg:'list find success',
                result:result.filter(el=>{
                    return el.category_id=="4"  && el.showbannerstatus=='1' && el.showstatus=='1'
                })
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.status(404).send({
            msg:'Inavalid request'
        })
    }   
})
module.exports = router;
