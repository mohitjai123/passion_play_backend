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

router.get('/shortFilmsmovieList', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT a.id, a.title, a.category_id,a.status as movievideostatus, a.subcategory_id, b.name FROM admin_movie_table a JOIN subcategory b ON a.subcategory_id= b.id;", function (err, result, fields) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
            console.log(result);
            filterdata = result.filter((thing, index, self) =>
            index === self.findIndex((t) => (
              t.subcategory_id === thing.subcategory_id 
            ))
          )
            res.send({
                msg:'list find success',
                result:filterdata.filter(el=>{
                    return el.movievideostatus=="1" && el.category_id=='5'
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

// short films with movie detail 

router.get("/shortfilmsListwithDetail", async (req, res) => {
    const category_id='5'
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
              const resultfilter=result.filter(e=>{
                return e.category_id==category_id
              })

              // fetch subcategory list
              con.connect(function (err) {
                if (err) throw err;
                con.query(
                  `SELECT * FROM subcategory WHERE category_id=${category_id}`,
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
                        resultfilter.forEach(ele => {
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
  
   // find short film Detail by subcategory name
  router.post('/find_short_film_video_detail_bysubcategory_name', async (req, res) => {
    const subcategory_id = req.body.subcategory_id;
    const category_id='5'
    try {
      con.connect(function (err) {
        if (err) throw err;
        con.query(
          `SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.year as year,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=${subcategory_id} AND admin_movie_table.category_id=${category_id} );`,
          function (err, result, fields) {
            if (err) {
              res.send({
                msg: "Invalid Request",
                err: err
              });
            } else {
              // fetch subcategory Video Detail
              // console.log(result);
              res.send({
                msg: "list find success",
                subcategorylist: result.filter((v, i, a) => a.findIndex(t => (t.id === v.id)) === i)
                ,
              });
            }
          }
        );
      });
    }
    catch (err) {
      res.send({
        msg: "Invalid Request",
        err: err      });
    }
  })



router.get('/shortmovieListwithDetail', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT admin_movie_table.id as id,admin_movie_table.category_id as category_id,admin_movie_table.subcategory_id as subcategory_id,admin_movie_table.title as title,admin_movie_table.video as video,admin_movie_table.video_path as video_path,admin_movie_table.file as image,admin_movie_table.description as videodesc,admin_movie_table.image_path as image_path,admin_movie_table.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((admin_movie_table RIGHT JOIN categories ON admin_movie_table.category_id=categories.id) RIGHT JOIN subcategory ON admin_movie_table.subcategory_id=subcategory.id);", function (err, result, fields) { 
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
                  return   el.id !=null && el.status=="1" && el.category_id=='5'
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

