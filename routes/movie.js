var mysql = require("mysql2");
const express = require("express");
const router = express.Router();
var checkAuth = require("./middleware/verifyAuth");
const con = require('../config/db_config');

// var con = mysql.createConnection({
//   host: "localhost",
//   user: "kidzjoy_root",
//   password: "kidsflixx@786$",
//   database: "kidzjoy_kidsflixx"
// });
// var con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "Test@12345",
//     database: "kidsflixx"
//   });
// for Home Crousel List API

// for kidzjoy original movie List for Home Crousel;
router.get("/getkidzjoyoriginalmovieList", async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT * FROM admin_movie_table WHERE status= ? AND category_id=? LIMIT 10`, ['1', '9'],
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "Invalid Request",
              err: err
            });
          } else {

            res.send({
              msg: "list find success",
              result: result
            });
          }
        }
      );
    });
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "Invalid Request",
      err: err
    });
  }
});

// for kidzjoy original movie List for All List;

router.get("/getkidzjoyoriginalallmovieList", async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT * FROM admin_movie_table WHERE status= ? AND category_id=?`, ['1', '9'],
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "Invalid Request",
              err: err
            });
          } else {

            res.send({
              msg: "list find success",
              result: result
            });
          }
        }
      );
    });
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "Invalid Request",
      err: err
    });
  }
});

router.get("/movieList", async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        `SELECT * FROM admin_movie_table WHERE category_id=? AND status= ? LIMIT 10`, ['3', '1'],
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "Invalid Request",
              err: err
            });
          } else {
            console.log(result);
            filterdata = result.filter(
              (thing, index, self) =>
                index ===
                self.findIndex((t) => t.subcategory_id === thing.subcategory_id)
            );
            const data = filterdata.filter((el) => {
              return el.movievideostatus == "1" && el.category_id == "3";
            })
            res.send({
              msg: "list find success",
              result: result
            });
          }
        }
      );
    });
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "Invalid Request",
      err: err
    });
  }
});
// for all movie  list   API
router.get("/getmovieList", async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        `SELECT * FROM admin_movie_table WHERE status= ?`, ['1'],
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "list empty",
            });
          } else {
            res.send({
              msg: "list find success",
              result: result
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

router.get("/movieListwithDetail", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        "SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.year as year,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);",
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
                `SELECT * FROM subcategory WHERE category_id=3`,
                function (err, subcategorylist, fields) {
                  if (err) {
                    res.send({
                      msg: "list empty",
                      err: err
                    });
                  } else {
                    // console.log(result);
                    subcategorylist.forEach(el => {
                      el.movielist = []
                      result.forEach(ele => {
                        if (el.id == ele.subcategory_id) {
                          el.movielist.push(ele)
                        }
                      })

                    })
                    subcategorylist.forEach(o => {
                      // delete o.id
                      //   &&
                      delete o.category_id
                        && delete o.description
                        && delete o.status
                        && delete o.created_by
                        && delete o.updated_by
                        && delete o.created_at
                        && delete o.updated_at

                    })
                    res.send({
                      msg: "list find success",
                      subcategorylist: subcategorylist,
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

// find movie Detail by subcategory name
router.post('/find_movie_video_detail_bysubcategory_name', async (req, res) => {
  const subcategory_id = req.body.subcategory_id;
  const category_id='3'
  try {
    con.connect(function (err) {
      if (err) throw err;
      con.query(
        `SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.year as year,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=${subcategory_id} AND admin_movie_table.category_id=${category_id} );`,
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

router.get("/moviesubCategoryList", async (req, res) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        "SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);",
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "list empty",
            });
          } else {
            console.log(result);
            result.filter((el) => {
              return el.id != null && el.status == "1" && el.category_id == "3";
            });
            res.send({
              msg: "list find success",
              result: result,
            });

            //             const filtersubcategoryList =
            //             = data.filter((thing, index, self) =>
            //   index === self.findIndex((t) => (
            //     t.subcategory_id === thing.subcategory_id
            //   ))
            // )
            // })
            // data.reduce(function (
            //   acc,
            //   el,
            //   i,
            //   arr
            // ) {
            //   if (
            //     arr.indexOf(el.subcategory_id) !== i &&
            //     acc.indexOf(el.subcategory_id) < 0
            //   )
            //     acc.push(el.subcategory_id);
            //   return acc;
            // },
            // []);

            // filtersubcategoryList.forEach((element) => {
            //   element.subcategory_name = [];
            //   data.forEach((el) => {
            //     const data = element.subcategory_name === el.subcategory_name;

            //     element.subcategory_name.push(data);
            //   });
            // });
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


router.post("/findVideoDetailbycategory&id", (req, res) => {
  try {
    const category_id = req.body.category_id;
    const video_id = req.body.video_id;
    if (!category_id || !video_id) {
      res.status(404).send({
        msg: "InValid Request",
      });
    } else {
      con.connect(function (err) {
        if (err) throw err;

        con.query(
          `SELECT * FROM admin_movie_table WHERE category_id=${category_id} AND id=${video_id}`,
          function (err, doc, fields) {
            if (err) {
              res.status(404).send({
                msg: "Data Not Found",
              });
            } else {
              con.query(
                "SELECT a.id, a.movie_id, a.language_id as languageid,b.name as languagename FROM admin_movie_language_mapping a JOIN languages b ON a.language_id= b.id;",
                function (err, result, fields) {
                  if (err) {
                    res.status(404).send({
                      msg: "Data Not Found",
                    });
                  } else {
                    const language = [];
                    result.forEach((el) => {
                      if (el.movie_id == video_id) {
                        language.push(el.languagename);
                      }
                    });

                    con.query(
                      "SELECT a.id, a.movie_id, a.content_id as contentid,b.name as contenttypename FROM admin_movie_content_mapping a JOIN content_type b ON a.content_id= b.id;",
                      function (err, contentresult, fields) {
                        if (err) {
                          res.status(404).send({
                            msg: "Data Not Found",
                          });
                        } else {
                          const contenttype = [];
                          contentresult.forEach((el) => {
                            if (el.movie_id == video_id) {
                              contenttype.push(el.contenttypename);
                            }
                          });
                          res.status(200).send({
                            msg: "success",
                            // result:result,
                            detail: doc,
                            language: language,
                            contenttype: contenttype,
                          });

                          // res.status(200).send({
                          //     msg: 'list find success',
                          //     result: {
                          //         moviedetail: doc,
                          //         contenttype: contenttype,
                          //         language: language,
                          //         seasonlist: seasonlist
                          //     }

                          // })
                        }
                      }
                    );
                  }
                }
              );
            }
          }
        );
      });
    }
  } catch (err) {
    console.log("Error" + err);
    res.status(400).send({
      msg: "Invalid Request",
    });
  }
});

router.get("/getMovieList", async (req, res, next) => {
  try {
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        "SELECT a.id, a.title, a.category_id,a.status as movievideostatus, a.subcategory_id, b.name FROM admin_movie_table a JOIN subcategory b ON a.subcategory_id= b.id;",
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "list empty",
            });
          } else {
            console.log(result);
            filterdata = result.filter(
              (thing, index, self) =>
                index ===
                self.findIndex((t) => t.subcategory_id === thing.subcategory_id)
            );
            res.send({
              msg: "list find success",
              result: filterdata.filter((el) => {
                return el.movievideostatus == "1" && el.category_id == "3";
              }),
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
// Home Page Fetch video List by category Id
router.post("/FindVideoListWithDetailbyCategoryId", async (req, res) => {
  try {
    const category_id = req.body.category_id;
    if (!category_id || category_id == "") {
      res.status(404).send({
        msg: "Empty Request",
      });
    }
    con.connect(function (err) {
      if (err) throw err;
      // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
      con.query(
        "SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);",
        function (err, result, fields) {
          if (err) {
            res.send({
              msg: "Error Response",
              err: err,
            });
          } else {
            console.log(result);
            res.send({
              msg: "list find success",
              result: result.filter((el) => {
                return (
                  el.id != null &&
                  el.status == "1" &&
                  el.category_id == category_id
                );
              }),
            });
          }
        }
      );
    });
  } catch (err) {
    console.log("Error" + err);
    res.send({
      msg: "Request Rejected",
      err: err,
    });
  }
});


// find video detail by video id


router.post("/findmoviedetail/:id", (req, res) => {
  try {
    const video_id = req.params.id;
    if (!video_id) {
      res.status(404).send({
        msg: "InValid Request",
      });
    } else {
      con.connect(function (err) {
        if (err) throw err;
        con.query(
          `SELECT * FROM admin_movie_table WHERE id= ?`, [video_id],
          function (err, doc, fields) {
            if (err) {
              res.status(404).send({
                msg: "Data Not Found",
              });
            } else {
              con.query(
                "SELECT a.id, a.movie_id, a.language_id as languageid,b.name as languagename FROM admin_movie_language_mapping a JOIN languages b ON a.language_id= b.id;",
                function (err, result, fields) {
                  if (err) {
                    res.status(404).send({
                      msg: "Data Not Found",
                    });
                  } else {
                    const language = [];
                    result.forEach((el) => {
                      if (el.movie_id == video_id) {
                        language.push(el.languagename);
                      }
                    });
                    con.query(
                      "SELECT a.id, a.movie_id, a.content_id as contentid,b.name as contenttypename FROM admin_movie_content_mapping a JOIN content_type b ON a.content_id= b.id;",
                      function (err, contentresult, fields) {
                        if (err) {
                          res.status(404).send({
                            msg: "Data Not Found",
                          });
                        } else {
                          const contenttype = [];
                          contentresult.forEach((el) => {
                            if (el.movie_id == video_id) {
                              contenttype.push(el.contenttypename);
                            }
                          });
                          con.query(
                            "SELECT * FROM categories",
                            function (err, categorylist, fields) {
                              if(err){
                                res.status(404).send({
                                  msg: "Data Not Found",
                                });
                              }
                              else{
                                res.status(200).send({
                                  msg: "success",
                                  detail: doc,
                                  language: language,
                                  contenttype: contenttype,
                                  categoryList:categorylist,
                                });
                              }
                            })
                         
                        }
                      }
                    );
                  }
                }
              );
            }
          }
        );
      });
    }
  } catch (err) {
    console.log("Error" + err);
    res.status(400).send({
      msg: "Invalid Request",
    });
  }
});

module.exports = router;
