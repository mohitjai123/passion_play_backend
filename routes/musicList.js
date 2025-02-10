var mysql = require("mysql2");
const express = require("express");
const router = express.Router();
var checkAuth = require("./middleware/verifyAuth");
const con = require('../config/db_config');

// var con = mysql.createConnection({
//     host: "localhost",
//     user: "kidzjoy_root",
//     password: "kidsflixx@786$",
//     database: "kidzjoy_kidsflixx"
// });


// music subcategory api
 
router.post('/music_sbcategory_list', async (req, res) => {
        const category_id=req.body.category_id
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query( `SELECT * FROM subcategory  WHERE subcategory.category_id=${category_id}`, function (err, result, fields) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
        //     console.log(result);
        //     filterdata = result.filter((thing, index, self) =>
        //     index === self.findIndex((t) => (
        //       t.subcategory_id === thing.subcategory_id 
        //     ))
        //   )
            res.send({
                msg:'list find success',
                result:result.filter(el=>{
                    return el.status=="1"
                })
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'list empty'   
        })
    }   
})
router.post("/audio_music_list", async (req, res) => {
    const subcategory_id=req.body.subcategory_id;
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(
            `SELECT STRAIGHT_JOIN
            s.id,
            s.title,
            s.category_id,s.subcategory_id,s.title,s.file,s.image_path,s.singer_name,s.description,s.lyrics,s.audio_video,s.audio_video_path,s.release_date,s.video_type,s.duration,
            s.status,
            cat.name  category_name,
            subcat.name  subcategory_name
         FROM songs s LEFT JOIN categories cat ON s.category_id = cat.id LEFT JOIN subcategory subcat on s.subcategory_id = subcat.id
      `,
                function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: "Error",
                            err: err
                        });
                    } else {
                        con.query(
                            ` SELECT STRAIGHT_JOIN
                   scm.id,scm.song_id,scm.content_id,
                   ct.name  contenttype_name,ct.status  contenttype_status
                   FROM song_content_mapping scm LEFT JOIN content_type ct ON scm.content_id = ct.id `
                            ,
                            function (err, contentresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: "Error",
                                        err: err
                                    })
                                }
                                else {
                                    result.forEach((el) => {
                                        el.contenttype = []
                                        contentresult.forEach((ele) => {
                                            if (el.id == ele.song_id) {
                                               el.contenttype.push(ele.contenttype_name);
                                            }
                                        })

                                    })
                                    res.send({
                                        msg: "list find success",
                                        result: result.filter((el) => {
                                            return (
                                                el.id != null && el.status == "1" && el.subcategory_id==subcategory_id
                                            );
                                        }),
                                       
                                    });
                                }
                            }
                        )

                    }
                }
            );
        });
    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "list empty",
        });
    }
});

// find music song by id

router.post("/audio_music_detailby_id", async (req, res) => {
    const song_id=req.body.song_id
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(
                `SELECT STRAIGHT_JOIN
            s.id,
            s.title,
            s.category_id,s.subcategory_id,s.title,s.file,s.image_path,s.singer_name,s.description,s.lyrics,s.audio_video,s.audio_video_path,s.release_date,s.video_type,s.duration,
            s.status,
            cat.name  category_name,
            subcat.name  subcategory_name
         FROM songs s LEFT JOIN categories cat ON s.category_id = cat.id LEFT JOIN subcategory subcat on s.subcategory_id = subcat.id
      `,
                function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: "Error",
                            err: err
                        });
                    } else {
                        con.query(
                            ` SELECT STRAIGHT_JOIN
                   scm.id,scm.song_id,scm.content_id,
                   ct.name  contenttype_name,ct.status  contenttype_status
                   FROM song_content_mapping scm LEFT JOIN content_type ct ON scm.content_id = ct.id `
                            ,
                            function (err, contentresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: "Error",
                                        err: err
                                    })
                                }
                                else {
                                    result.forEach((el) => {
                                        el.contenttype = []
                                        contentresult.forEach((ele) => {
                                            if (el.id == ele.song_id) {
                                               el.contenttype.push(ele.contenttype_name);
                                            }
                                        })

                                    })
                                    res.send({
                                        msg: "list find success",
                                        result: result.filter((el) => {
                                            return (
                                                el.id != null && el.status == "1" && el.id==song_id
                                            );
                                        }),
                                       
                                    });
                                }
                            }
                        )

                    }
                }
            );
        });
    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "list empty",
        });
    }
});


// for video music api


// for video music list api
router.post("/video_music_list", async (req, res) => {
    const subcategory_id=req.body.subcategory_id;
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(
                `SELECT STRAIGHT_JOIN
            s.id,
            s.title,
            s.category_id,s.subcategory_id,s.title,s.file,s.image_path,s.singer_name,s.description,s.lyrics,s.audio_video,s.audio_video_path,s.release_date,s.video_type,s.duration,
            s.status,
            cat.name  category_name,
            subcat.name  subcategory_name
         FROM songs s LEFT JOIN categories cat ON s.category_id = cat.id LEFT JOIN subcategory subcat on s.subcategory_id = subcat.id
      `,
                function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: "Error",
                            err: err
                        });
                    } else {
                        con.query(
                            ` SELECT STRAIGHT_JOIN
                   scm.id,scm.song_id,scm.content_id,
                   ct.name  contenttype_name,ct.status  contenttype_status
                   FROM song_content_mapping scm LEFT JOIN content_type ct ON scm.content_id = ct.id `
                            ,
                            function (err, contentresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: "Error",
                                        err: err
                                    })
                                }
                                else {
                                    result.forEach((el) => {
                                        el.contenttype = []
                                        contentresult.forEach((ele) => {
                                            if (el.id == ele.song_id) {
                                               el.contenttype.push(ele.contenttype_name);
                                            }
                                        })

                                    })
                                    res.send({
                                        msg: "list find success",
                                        result: result.filter((el) => {
                                            return (
                                                el.id != null && el.status == "1" && el.subcategory_id==subcategory_id
                                            );
                                        }),
                                       
                                    });
                                }
                            }
                        )

                    }
                }
            );
        });
    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "list empty",
        });
    }
});

// for video music detail by id

router.post("/video_music_detailby_id", async (req, res) => {
    const song_id=req.body.song_id
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(
                `SELECT STRAIGHT_JOIN
            s.id,
            s.title,
            s.category_id,s.subcategory_id,s.title,s.file,s.image_path,s.singer_name,s.description,s.lyrics,s.audio_video,s.audio_video_path,s.release_date,s.video_type,s.duration,
            s.status,
            cat.name  category_name,
            subcat.name  subcategory_name
         FROM songs s LEFT JOIN categories cat ON s.category_id = cat.id LEFT JOIN subcategory subcat on s.subcategory_id = subcat.id
      `,
                function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: "Error",
                            err: err
                        });
                    } else {
                        con.query(
                            ` SELECT STRAIGHT_JOIN
                   scm.id,scm.song_id,scm.content_id,
                   ct.name  contenttype_name,ct.status  contenttype_status
                   FROM song_content_mapping scm LEFT JOIN content_type ct ON scm.content_id = ct.id `
                            ,
                            function (err, contentresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: "Error",
                                        err: err
                                    })
                                }
                                else {
                                    result.forEach((el) => {
                                        el.contenttype = []
                                        contentresult.forEach((ele) => {
                                            if (el.id == ele.song_id) {
                                               el.contenttype.push(ele.contenttype_name);
                                            }
                                        })

                                    })
                                    res.send({
                                        msg: "list find success",
                                        result: result.filter((el) => {
                                            return (
                                                el.id != null && el.status == "1" && el.id==song_id
                                            );
                                        }),
                                       
                                    });
                                }
                            }
                        )

                    }
                }
            );
        });
    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "list empty",
        });
    }
});

module.exports = router;
