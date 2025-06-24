const express = require('express');
var mysql = require('mysql2');
const dotenv = require('dotenv');
dotenv.config();
const router = express.Router();
// const multer = require('multer');
const path = require('path');
// const { where } = require('sequelize/types');
var db = require('../config/database')
const VideoUpload = db.videoUpload;
const ContentTypedb = db.videoUploadContentType;
const Category = db.videocategory;
const SubCategory = db.videosubcategory;
const ContentType = db.contenttype;
const con = require('../config/db_config');

// find subcategory list by userid and category name or id Not Use
router.post('/getsubcategorylistbyuserid&category', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query("SELECT a.id, a.user_id, a.title, a.category_id,a.status as videostatus, a.subcategory_id, a.video, a.video_path, a.image, a.image_path, a.desc, b.name FROM videoUploads a JOIN subcategory b ON a.subcategory_id= b.id;", function (err, result, fields) {

        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
          filterdata = result.filter((thing, index, self) =>
            index === self.findIndex((t) => (
              t.subcategory_id === thing.subcategory_id
            ))
          )
          res.send({
            msg: 'List Success',
            data: filterdata.filter(el => {
              return el.category_id == req.body.category_id && el.videostatus == 1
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
// Use web and app 
router.get("/gettalenthuntvideolistwithdetail", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        "SELECT videoUploads.id as id,videoUploads.category_id as category_id,videoUploads.subcategory_id as subcategory_id,videoUploads.title as title,videoUploads.video as video,videoUploads.video_path as video_path,videoUploads.image_path as image_path,videoUploads.image as image,videoUploads.desc as videodesc,videoUploads.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((videoUploads RIGHT JOIN categories ON videoUploads.category_id=categories.id) RIGHT JOIN subcategory ON videoUploads.subcategory_id=subcategory.id);",
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "list empty",
              err: err
            });
          } else {
            
            // fetch subcategory list
            con.connect(function (err) {
              if (err) throw err;
              con.query(
                `SELECT * FROM subcategory WHERE category_id=1 AND status="1"`,
                function (err, subcategorylist, fields) {
                  if (err) {
                    res.send({
                      msg: "list empty",
                      err: err
                    });
                  } else {
                    const statusfilterresult = result.filter(el => {
                      return el.status == '1'
                    });
                    subcategorylist.forEach(el => {
                      el.movielist = []
                      statusfilterresult.forEach(ele => {
                        if (el.id == ele.subcategory_id) {
                          ele.video_url = `${process.env.TALNETHUNT_BASEURL}/videostream/${ele.video}`
                          ele.image_url = `${process.env.TALNETHUNT_BASEURL}/fetchUplaodImage/${ele.image}`
                          el.movielist.push(ele,)
                        }
                      })
                    });
                    subcategorylist.forEach(op=>{
                      op.movielist.reverse();
                      // op.movielist.sort((a,b) => Date.parse(b.created_at) - Date.parse(a.created_at))
                      // console.log(op.movielist)
                    })
                    subcategorylist.forEach(o => {
                      // delete o.id
                      //   &&
                      delete o.category_id
                        && delete o.description
                        && delete o.status
                        // && delete o.created_by
                        // && delete o.updated_by
                        // && delete o.created_at
                        // && delete o.updated_at

                    })

                    res.send({
                      msg: "list find success",
                      subcategorylist: subcategorylist.filter(el => {
                        return el.movielist.length > 0
                      }),
                      //  result: result.filter((el) => {
                      //   return (
                      //     el.id != null && el.status == "1" && el.category_id == "3"
                      //   );
                      // }),

                    });
                  }
                }
              );
            });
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
router.get('/getTalentHunt_subcategory_VideoList/:subcategory_id', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) {
        res.json({
          msg: 'Invalid Request',
          err: err
        })
      }
      else {
        const query = 'SELECT * FROM videoUploads WHERE status=? AND subcategory_id=?'
        con.query(query, ["1", req.params.subcategory_id], function (err, result, fields) {
          if (err) {
            res.json({
              msg: 'Invalid Request',
              err: err
            })
          }
          else {
            result.forEach(el => {
              el.video_url = `${process.env.TALNETHUNT_BASEURL}/videostream/${el.video}`
              el.image_url = `${process.env.TALNETHUNT_BASEURL}/fetchUplaodImage/${el.image}`
              delete el.video_path
                && delete el.video
                && delete el.image_path
                && delete el.image
            })
            res.json({
              msg: 'List Find Success',
              result: result
            })
          }
        })

      }
    })
  }
  catch (err) {
    res.json({
      msg: 'Invalid Request',
      err: err
    })
  }
})
// upload video detail Fetch By video id

router.post('/TalentHuntvideoDetailbyid/:id', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) {
        res.json({
          msg: 'Invalid Request',
          err: err
        })
      }
      else {
        const query = 'SELECT * FROM videoUploads WHERE id=?'
        con.query(query, [req.params.id], function (err, result, fields) {
          if (err) {
            res.json({
              msg: 'Invalid Request',
              err: err
            })
          }
          else {
            if (result.length !== 0) {
              const video_id = result[0].id
              const query = `SELECT * FROM content_type WHERE id IN (SELECT contenttype_id FROM videoUploadContentTypes WHERE video_id=?)`;
              con.query(query, [video_id], function (err1, result1, fields) {
                if (err1) {
                  res.json({
                    msg: 'Invalid Request',
                    err: err1
                  })
                }
                else {
                  result.forEach(el => {
                    el.video_url = `${process.env.TALNETHUNT_BASEURL}/videostream/${el.video}`
                    el.image_url = `${process.env.TALNETHUNT_BASEURL}/fetchUplaodImage/${el.image}`
                    delete el.video_path
                      && delete el.video
                      && delete el.video_path
                      && delete el.image_path
                      && delete el.image
                  })
                  result1.forEach(o => {

                    delete o.status
                      && delete o.created_by
                      && delete o.updated_by
                      && delete o.created_at
                      && delete o.updated_at

                  });
                  res.json({
                    msg: 'Data Find Success',
                    detail: result,
                    contenttypeList: result1
                  })
                }
              })

            }
            else {
              res.json({
                msg: 'Data Not Found'
              })

            }

          }
        })
      }
    })
  }
  catch (err) {
    res.send({
      msg: 'Invalid Request',
      err: err
    });
  }
})

// Get TalentHuntVideoList with Detail use in web
router.post('/getTalentHuntVideoList', async (req, res) => {
  try {
    const category_id = req.body.category_id
    if (!category_id || category_id === '') {
      res.status(404).send({
        msg: 'Empty Request',
      })
    }
    con.connect(function (err) {
      if (err) throw err;
      //  "SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.year as year,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);",

      con.query("SELECT a.id, a.user_id, a.title, a.category_id,a.status as videostatus, a.subcategory_id, a.video, a.video_path, a.image, a.image_path, a.desc, b.name FROM videoUploads a JOIN subcategory b ON a.subcategory_id= b.id;", function (err, result, fields) {

        if (err) {
          res.status(404).send({
            msg: 'Error Response',
            err: err
          })
        }
        else {
          console.log(result);
          res.status(200).send({
            msg: 'List Success',
            data: result.filter(el => {
              return el.category_id == req.body.category_id && el.videostatus == 1
            })
          })
        }

      });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.status(404).send({
      msg: 'Request Rejected',
      err: err
    })
  }


})
// check use
router.post('/gettalenthuntsubCategoryvideolist', async (req, res) => {
  try {
    const subcategory_id = req.body.subcate_id
    con.connect(function (err) {
      if (err) throw err;
      con.query(`SELECT * FROM videoUploads WHERE subcategory_id=${subcategory_id}`, function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
          res.send({
            msg: 'list find success',
            result: result.filter(el => {
              return el.status == '1'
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
// not use
router.post('/getsublist', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query("SELECT * FROM videoUploads", function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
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
// Not use
router.post('/getuploadmovieListbycategoryid', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query(`SELECT * FROM videoUploads WHERE category_id= ${req.body.category_id} AND user_id=${req.body.user_id}`, function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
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
// get movie list by category id
router.post('/getmovielistbysubcategoryanduserid', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query("SELECT videoUploads.id as id,videoUploads.user_id as user_id,videoUploads.category_id as category_id,videoUploads.subcategory_id as subcategory_id,videoUploads.title as title,videoUploads.video as video,videoUploads.video_path as video_path,videoUploads.image as image,videoUploads.desc as videodesc,videoUploads.image_path as image_path,videoUploads.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((videoUploads RIGHT JOIN categories ON categories.id=videoUploads.category_id) RIGHT JOIN subcategory ON subcategory.id=videoUploads.subcategory_id);", function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
          // filterdata = result.filter((thing, index, self) =>
          //      index === self.findIndex((t) => (
          //        t.subcategory_id === thing.subcategory_id 
          //      ))
          //    )
          res.send({
            msg: 'List Success',
            data:
              result.filter(el => {
                return el.category_id == req.body.category_id && el.status == 1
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

  // try {
  //      const category_name=req.body.category_name
  //      const subcategory_name=req.body.subcategory_name
  //     let data = await VideoUpload.findAll(
  //         {
  //             where:{
  //                 // user_id:user_id,
  //                 category_id:req.body.category_id}
  //     }
  //     )
  //     if (data.length > 0) {
  //         res.json({
  //             msg: "List Success",
  //             data: data
  //         })
  //     }
  //     else {
  //         res.json({
  //             msg: 'list Empty'
  //         })
  //     }

  // }
  // catch(err) {
  //    // console.log(err)
  //     res.json({
  //         msg: 'Error'
  //     })
  // }
})

router.post('/getmoviecontenttypelistbyuseridandsubcatid', async (req, res) => {


  try {
    console.log(req.body)
    const video_id = req.body.video_id
    const subcategory_name = req.body.subcategory_name
    let data = await ContentTypedb.findAll({
      where: { video_id: video_id, subcategory_name: subcategory_name }
    })
    if (data.length > 0) {
      res.json({
        msg: "List Success",
        data: data
      })
    }
    else {
      res.json({
        msg: 'list Empty'
      })
    }

  }
  catch (err) {
    console.log(err)
    res.json({
      msg: 'Error'
    })
  }
})

router.get('/getallmovieList', async (req, res) => {


  try {

    let data = await VideoUpload.findAll()
    if (data.length > 0) {
      res.json({
        msg: "List Success",
        data: data
      })
    }
    else {
      res.json({
        msg: 'list Empty'
      })
    }

  }
  catch (err) {
    console.log(err)
    res.json({
      msg: 'Error'
    })
  }
})
// upload video with category name,subcategory name 
router.post('/videocatandsubcatname', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query("SELECT videoUploads.id as id,videoUploads.user_id as user_id,videoUploads.category_id as category_id,videoUploads.subcategory_id as subcategory_id,videoUploads.title as title,videoUploads.video as video,videoUploads.video_path as video_path,videoUploads.image as image,videoUploads.desc as videodesc,videoUploads.image_path as image_path,videoUploads.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((videoUploads RIGHT JOIN categories ON categories.id=videoUploads.category_id) RIGHT JOIN subcategory ON subcategory.id=videoUploads.subcategory_id);", function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          console.log(result);
          // filterdata = result.filter((thing, index, self) =>
          //      index === self.findIndex((t) => (
          //        t.subcategory_id === thing.subcategory_id 
          //      ))
          //    )
          res.send({
            msg: 'List Success',
            data:
              result.filter(el => {
                return el.user_id !== null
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

/// find 

router.post('/findvideosubcategoryListbycategoryid', async (req, res) => {
  try {
    const data = {
      category_id: req.body.category_id,
      subcategory_id: req.body.subcategory_id,
      video_id: req.body.video_id
    }
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      // con.query("SELECT a.id, a.subcate_id, a.conttype_id, b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 

      con.query(`SELECT * FROM subcategory WHERE subcategory.category_id=${data.category_id}`, function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          try {
            const data = {
              category_id: req.body.category_id,
              subcategory_id: req.body.subcategory_id,
              video_id: req.body.video_id
            }
            con.connect(function (err) {
              if (err) throw err;
              // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
              con.query("SELECT a.subcate_id,a.conttype_id ,b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, contentList) {
                if (err) {
                  res.send({
                    msg: 'list empty'
                  })
                }
                else {
                  const filterresult = contentList.filter(el => {
                    return el.subcate_id == data.subcategory_id

                  })
                  console.log(result);
                  res.send({
                    msg: 'list find success',
                    contenttypeList: filterresult,
                    subcategoryList: result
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
          // res.send({
          //     msg:'List Success',
          //     data:result

          // })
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
// router.post('/findcontenttypelistbysubcategoryid', async (req, res) => {
//     try{
//         const data={
//             category_id:req.body.category_id,
//             subcategory_id:req.body.subcategory_id,
//             video_id:req.body.video_id
//         }
//         con.connect(function(err) {
//             if (err) throw err;
//            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
//             con.query("SELECT a.subcate_id,a.conttype_id ,b.name FROM subcategory_contenttype_mapings a JOIN content_type b ON a.conttype_id = b.id;", function (err, result) { 
//                 if (err){
//             res.send({
//                 msg:'list empty'   
//             })
//            }
//            else{
//                const filterresult=result.filter(el=>{
//                    return el.subcate_id==data.subcategory_id

//                })
//             console.log(result);
//             res.send({
//                 msg:'list find success',
//                 result:filterresult
//             })
//           }

//             });

//           }); 
//     }
//     catch(err){
//         console.log('Error'+ err)
//         res.send({
//             msg:'something error'
//         })
//     }
// })


module.exports = router;