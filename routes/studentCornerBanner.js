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
router.get('/getstudentcornerBannerlist', async (req, res,next) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT a.id, a.category_id,a.status as moviebannerstatus, a.subcategory_id,a.video_id,a.heading,a.description,a.image,a.image_path,a.video,a.video_path, b.video as moviebannervideo,b.video_path as moviebannervideopath FROM admin_banner_upload a JOIN admin_movie_table b ON a.video_id=b.id;", function (err, result, fields) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
           
            res.send({
                msg:'list find success',
                result:result.filter(el=>{
                    return el.category_id=="2" && el.moviebannerstatus=='1'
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
