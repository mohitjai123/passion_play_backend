var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
var checkAuth = require('./middleware/verifyAuth')
const con = require('../config/db_config');
// var con = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "test123",
//   database: "kidzjoy_kidsflixx"
// });

// get Bannerlist for HomePage

router.get('/homePageBannerList', async (req, res, next) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM admin_banner_upload WHERE status= ? AND banner_home_status=?`, ['1', 1], function (err, result, fields) {
                if (err) {
                    res.send({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    result.forEach(el=>{
                        el.image_url=`https://cinemaadm.testersgroup.com${el.image_path}`
                        el.video_url=`https://cinemaadm.testersgroup.com${el.video_path}`
                    })
                    res.send({
                        msg: 'list find success',
                        result: result

                    })
                }

            });

        });
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'Invalid Request',
            err: err
        })
    }
});
// get banner by category id;
router.post('/getBannerList', async (req, res, next) => {
    try {
        const category_id=req.body.category_id;
        if(category_id){
            con.connect(function (err) {
                if (err) throw err;
                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(`SELECT * FROM admin_banner_upload WHERE status= ? AND category_id=?`, ['1', category_id], function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        result.forEach(el=>{
                            el.image_url=`https://cinemaadm.testersgroup.com${el.image_path}`
                            el.video_url=`https://cinemaadm.testersgroup.com${el.video_path}`
                        })
                        res.send({
                            msg: 'list find success',
                            result: result
    
                        })
                    }
    
                });
    
            });
        }
        else{
            res.json({
                msg:'Request Data Empty'
            })
        }
       
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'Invalid Request',
            err: err
        })
    }
});

router.post('/getmusicbannerList', async (req, res, next) => {
    try {
        const category_id=req.body.category_id;
        const subcategory_id=req.body.subcategory_id;
        if(category_id && subcategory_id){
            con.connect(function (err) {
                if (err) throw err;
                // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(`SELECT * FROM admin_banner_upload WHERE subcategory_id= ? AND category_id=?`, [subcategory_id, category_id], function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        result.forEach(el=>{
                            el.image_url=`https://cinemaadm.testersgroup.com${el.image_path}`
                            el.video_url=`https://cinemaadm.testersgroup.com${el.video_path}`
                        })
                        res.send({
                            msg: 'list find success',
                            result: result.filter(el=>{
                                return el.status==='1'
                            })
    
                        })
                    }
    
                });
    
            });
        }
        else{
            res.json({
                msg:'Request Data Empty'
            })
        }
       
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'Invalid Request',
            err: err
        })
    }
});


router.get('/getHomeBannerBannerlist', async (req, res, next) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            const query = 'SELECT * FROM admin_banner_upload' 
            con.query("SELECT a.id, a.category_id,a.status as moviebannerstatus,a.banner_home_status as banner_home_status,a.subcategory_id,a.video_id,a.heading,a.description,a.image,a.image_path,a.video,a.video_path,a.banner_home_status, b.video as moviebannervideo,b.video_path as moviebannervideopath FROM admin_banner_upload a JOIN admin_movie_table b ON a.video_id=b.id;", function (err, result, fields) {
            if (err) {
                    res.send({
                        msg: 'Invalid Request'
                    })
                }
                else {
                    res.send({
                        msg: 'list find success',
                        result: result.filter(el => {
                            return el.moviebannerstatus == '1' && el.banner_home_status == '1'
                        })
                    })
                }

            });

        });
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'something error'
        })
    }
})

router.get('/isHideShow', async (req, res, next) => {
    try {
       
        con.connect(function (err) {
            if (err) throw err;
            
            con.query("SELECT * FROM tbl_hideshow", function (err, result, fields) {
            if (err) {
                    res.send({
                        msg: 'Invalid Request'
                    })
                }
                else {
                    res.send({
                        msg: 'list find success',
                        result: result
                    })
                }

            });

        });
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'something error'
        })
    }
})

module.exports = router;
