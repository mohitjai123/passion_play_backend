const { generate } = require("shortid");
var db = require('../config/database')
var randomize = require('randomatic');
var axios = require('axios');
const smtpTransport = require('nodemailer-smtp-transport');
const WishList = db.wishlist;
const con = require('../config/db_config');


var add_wishlist=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const video_id=req.body.video_id;
        const category_id=req.body.category_id;
        const subcategory_id=req.body.subcategory_id;
        const status=req.body.status;

        if(user_id && video_id && category_id && subcategory_id && status ){
            const data=await WishList.create({
                user_id,video_id,category_id,subcategory_id,status
            })
            .then(response=>{
                res.json({
                    msg:'Crate watch List',
                    result:response
                })
            })
            .catch(err=>{
                console.log(err)
            })
        }
        else{
            res.json({
                msg:'Empty Request',
            })        
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}
var delete_wishlist=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const category_id=req.body.category_id;
        const video_id=req.body.video_id;
        if(user_id && category_id && video_id){
        con.connect(function (err) {
            if (err) throw err;
            con.query(`DELETE FROM  wishlists WHERE user_id=? AND category_id=? AND video_id=?`, [user_id,category_id,video_id], function (err, result, fields) {
              if (err) {
                res.status(404).send({
                  msg: 'Invalid Request',
                  err: err
                })
              }
              else {
                res.status(200).send({
                  msg: 'Delete  Success',
                  result: result
                })
              }
            });

          });
        }
        else{
            res.json({
                msg:'Empty Request',
            })
        }
    }
    catch(err){
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}
var findwishlistVideo=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const video_id=req.body.video_id;
        const category_id=req.body.category_id;
        if(user_id && video_id && category_id){
        con.connect(function(err){
            if(err){
                res.json({
                    msg:'Invalid Request',
                    err:err
                })
            }
            else{
                const query=`SELECT * FROM wishlists WHERE user_id= ? AND video_id= ? AND category_id=?`;
                con.query(query,[user_id,video_id,category_id], function (err, result, fields) {
                    if (err) {
                        res.status(404).send({
                          msg: 'Invalid Request',
                          err: err
                        })
                      }
                      else {
                          if(result.length===0){
                            res.json({
                                msg:'Data Not Found'
                            })
                          }
                          else{
                            res.status(200).send({
                                msg: 'Find  Success',
                                result: result
                              })
                          }
                       
                      }
                })
            }
        })
        }
        else{
            res.json({
                msg:'Request Is Empty'
            })
        }

    }
    catch(err){
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
};

var fetchwishVideoList=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const category_id=req.body.category_id;
        if(user_id && category_id){
            con.connect(function (err) {
                if (err) throw err;
                const query=`SELECT * FROM admin_movie_table WHERE id IN (SELECT video_id FROM wishlists WHERE user_id=? AND category_id=?)`
                con.query(query, [user_id,category_id], function (err, result, fields) {
                  if (err) {
                    res.json({
                      msg: 'Invalid Request',
                      err: err
                    })
                  }
                  else {
                    res.json({
                      msg: 'Data Find Success',
                      result: result
                    })
                  }
                });
    
              });
        }
        else{
            res.json({
                msg:'Empty Request',
            }) 
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}


var fetchStudentCornerwishVideoList=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const category_id=req.body.category_id;
        if(user_id && category_id){
            con.connect(function (err) {
                if (err) throw err;
                const query=`SELECT * FROM student_corner WHERE id IN (SELECT video_id FROM wishlists WHERE user_id= ? AND category_id= ? )`
                con.query(query, [user_id,category_id], function (err, result, fields) {
                  if (err) {
                    res.json({
                      msg: 'Invalid Request',
                      err: err
                    })
                  }
                  else {
                    res.json({
                        msg: 'Data Find Success',
                        result: result
                    })
                  }
                });
    
              });
        }
        else{
            res.json({
                msg:'Empty Request',
            }) 
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}

var fetchTalentHUNTwishVideoList=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const category_id=req.body.category_id;
        if(user_id && category_id){
            con.connect(function (err) {
                if (err) throw err;
                const query=`SELECT * FROM videoUploads WHERE id IN (SELECT video_id FROM wishlists WHERE user_id=? AND category_id=? )`
                con.query(query, [user_id,category_id], function (err, result, fields) {
                  if (err) {
                    res.json({
                      msg: 'Invalid Request',
                      err: err
                    })
                  }
                  else {
                    res.json({
                        msg: 'Data Find  Success',
                        result: result
                    })
                  }
                });
    
              });
        }
        else{
            res.json({
                msg:'Empty Request',
            }) 
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}
var fetchSeriesWishListVideo=async(req,res)=>{
    try{
        const user_id=req.body.user_id;
        const category_id=req.body.category_id;
        if(user_id && category_id){
            con.connect(function (err) {
                if (err) throw err;
                const query=`SELECT * FROM admin_show_table WHERE id IN (SELECT video_id FROM wishlists WHERE user_id=? AND category_id=?)`
                con.query(query, [user_id,category_id], function (err, showrtableesult, fields) {
                    if (err) {
                        res.send({
                            msg: 'Error'
                        })
                    }
                    else {
                        if (showrtableesult.length > 0) {
                            con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: 'Error'
                                    })
                                }
                                else {
                                    if (seasontableresult.length > 0) {
                                        con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                                            if (err) {
                                                res.send({
                                                    msg: 'Error'
                                                })
                                            }
                                            else {
                                                showrtableesult.forEach(el => {
                                                    const seasonid = []
                                                    seasontableresult.filter(ele => {
                                                        const episodeList = []
                                                        if (el.id == ele.show_id) {
                                                            seasonid.push(ele.id)
                                                            el.seasonid = seasonid
    
                                                        }
                                                    })
    
    
                                                })
                                                if (episodetableresult.length > 0) {
    
                                                    res.send({
                                                        msg: 'show List Find',
                                                        result: showrtableesult
                                                    })
                                                }
                                                else {
    
                                                    res.send({
                                                        msg: 'show List Find & episode list empty',
                                                        result: showrtableesult
                                                    })
                                                }
                                            }
                                        })
    
    
                                    }
                                    else {
                                        res.send({
                                            msg: 'show List Find and seasonList empty',
                                            result: showrtableesult
                                        })
    
                                    }
    
                                }
    
                            });
    
                        }
                        else {
                            res.send({
                                msg: 'List Empty',result:[]
                            })
                        }
    
    
                    }
              
                    //   if (err) {
                //     res.json({
                //       msg: 'Invalid Request',
                //       err: err
                //     })
                //   }
                //   else {
                //     res.json({
                //         msg: 'Data Find  Success',
                //         result: result
                //     })
                //   }

                });
    
              });
        }
        else{
            res.json({
                msg:'Empty Request',
            }) 
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'Invalid Request',
            err:err
        })
    }
}


module.exports = {
    add_wishlist,delete_wishlist,findwishlistVideo,fetchwishVideoList,
    fetchStudentCornerwishVideoList,fetchTalentHUNTwishVideoList,fetchSeriesWishListVideo
    
}
