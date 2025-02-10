var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
const con = require('../config/db_config');

// var con = mysql.createConnection({
//   host: "localhost",
//   user: "kidzjoy_root",
//   password: "kidsflixx@786$",
//   database: "kidzjoy_kidsflixx"
// });
// student Corner  Get ALL List
router.get("/studentCornerListwithDetail", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT student_corner.id as id,student_corner.category_id as category_id,student_corner.subcategory_id as subcategory_id,student_corner.status as status,student_corner.subject as subject,student_corner.class as class,student_corner.teacher_name as teacher_name,student_corner.institution as institution,student_corner.city as city,student_corner.chapter as chapter,student_corner.topic as topic,student_corner.release_date as release_date,
        student_corner.file as file, student_corner.image_path as image_path,student_corner.video as video ,student_corner.video_path as video_path,student_corner.duration as duration
        ,categories.name as category_name,subcategory.name as subcategory_name from ((student_corner RIGHT JOIN categories ON student_corner.category_id=categories.id) RIGHT JOIN subcategory ON student_corner.subcategory_id=subcategory.id);`,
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
                `SELECT * FROM subcategory WHERE category_id=2`,
                function (err, subcategorylist, fields) {
                  if (err) {
                    res.send({
                      msg: "list empty",
                      err: err
                    });
                  } else {
                    // console.log(result);
                    const filterliststatus=result.filter(el=>{
                      return el.status==="1"
                    })
                    subcategorylist.forEach(el => {
                      el.movielist = []
                      filterliststatus.forEach(ele => {
                        if (el.id == ele.subcategory_id) {
                          el.movielist.push(ele)
                        }
                      })

                    })
                    
                    const filtersubcategory=subcategorylist.filter((el)=>{
                      return el.status=="1"
                    })
                    filtersubcategory.filter((el)=>{
                      el.movielist.sort(function(a, b) {
                        return b.id - a.id;
                      });
                    })

                    filtersubcategory.forEach(o => {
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
                      subcategorylist: filtersubcategory,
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
router.post('/findStudeCornerDetailByid/:id', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) {
        res.json({
          msg: 'Invalid Request',
          err: err
        })
      }
      else {
        const query = 'SELECT * FROM student_corner WHERE id=?'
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
              const query = `SELECT * FROM content_type WHERE id IN (SELECT content_id FROM student_content_mapping WHERE student_id=?)`;
              con.query(query, [video_id], function (err1, result1, fields) {
                if (err1) {
                  res.json({
                    msg: 'Invalid Request',
                    err: err1
                  })
                }
                else {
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
// studentCorner Get List Home Crousel
router.get("/studentcornerlist", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query("SELECT * FROM student_corner WHERE status=? LIMIT 10", ["1"], function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'Invalid Request',
            err: err
          })
        }
        else {


          res.send({
            msg: "list find success",
            result: result
          })
        }

      });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.send({
      msg: 'Invalid Request'
    })
  }
});
router.get("/getstudentcornerlist/:subcategory_id", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query("SELECT * FROM student_corner WHERE status=? AND subcategory_id=?", ["1",req.params.subcategory_id], function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'Invalid Request',
            err: err
          })
        }
        else {


          res.send({
            msg: "list find success",
            result: result
          })
        }

      });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.send({
      msg: 'Invalid Request'
    })
  }
});
// Student Corner Get Full List For listing Page
router.get("/getstudentcornerlist", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query("SELECT * FROM student_corner WHERE status=? ", ["1"], function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'Invalid Request',
            err: err
          })
        }
        else {


          res.send({
            msg: "list find success",
            result: result
          })
        }

      });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.send({
      msg: 'Invalid Request'
    })
  }
});
router.get('/studentCornermovieList', async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query("SELECT a.id, a.title, a.category_id,a.status as movievideostatus, a.subcategory_id, b.name FROM admin_movie_table a JOIN subcategory b ON a.subcategory_id= b.id;", function (err, result, fields) {
        if (err) {
          res.send({
            msg: 'list empty'
          })
        }
        else {
          // console.log(result);
          filterdata = result.filter((thing, index, self) =>
            index === self.findIndex((t) => (
              t.subcategory_id === thing.subcategory_id
            ))
          )
          console.log(filterdata[0].movievideostatus)
          res.send({
            msg: 'list find success',
            result: filterdata.filter(el => {
              return el.movievideostatus === "0" && el.category_id === '2'
            })
          })
        }

      });

    });
  }
  catch (err) {
    console.log('Error' + err)
    res.send({
      msg: 'list empty'
    })
  }
})

// router.get('/studentCornerListwithDetail', async (req, res) => {
//     try{
//         con.connect(function(err) {
//             if (err) throw err;
//            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
//             con.query("SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);", function (err, result, fields) { 
//                 if (err){
//             res.send({
//                 msg:'list empty'   
//             })
//            }
//            else{
//             console.log(result);
//             res.send({
//                 msg:'list find success',


//                 result:result.filter(el=>{
//                   return   el.id !=null && el.status=="1" && el.category_id=='2'
//                 })
//             })
//           }

//             });

//           }); 
//     }
//     catch(err){
//         console.log('Error'+ err)
//         res.send({
//             msg:'list empty'   
//         })
//     }   
// })

// find short film Detail by subcategory name
router.post('/find_student_corner_video_detail_bysubcategory_name', async (req, res) => {
  const subcategory_id = req.body.subcategory_id
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.year as year,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=${subcategory_id});`,
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "list empty",
              err: err
            });
          } else {
            // fetch subcategory Video Detail
            // console.log(result);
            res.send({
              msg: "list find success",
              subcategorylist: result.filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i)
              ,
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
  catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "list empty",
    });
  }
})


// router.get('/uploadvideocategory', async (req, res) => {
//     try{
//         con.connect(function(err) {
//             if (err) throw err;
//            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
//             con.query(`SELECT * FROM categories`, function (err, result, fields) { 
//            if (err){
//             res.send({
//                 msg:'list empty'   
//             })
//            }
//            else{
//             console.log(result);
//             res.send({
//                 msg:'list find success',
//                 result:result.filter(el=>{
//                     return el.id==1
//                 })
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

