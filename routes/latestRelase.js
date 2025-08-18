var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
var checkAuth = require('./middleware/verifyAuth')
const con = require('../config/db_config');


router.post('/gethomeCrouselvideotypeList', async (req, res, next) => {
  try {
    const videotype = req.body.videotype;
    const limit = req.body.limit
    if(videotype && limit){
    con.connect(function (err) {
      if (err) throw err;
      query=`select * from admin_movie_table WHERE video_type like '%${videotype}%' LIMIT ${Number(limit)}`
     // con.query(`SELECT * FROM admin_movie_table WHERE video_type= ? AND status='1' LIMIT ${Number(limit)}`, [videotype], function (err, result, fields) {
      con.query(query,[videotype],function (err, result, fields) {
        if (err) {
          res.status(404).send({
            msg: 'Something Error',
            err: err
          })
        }
        else {
          res.status(200).send({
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
    res.status(404).send({
      msg: 'Request Rejected',
      err: err
    })
  }
});
// USE  
router.post('/fetchhomeCrouselvideotypeList', async (req, res, next) => {
  try {
    const category_id = req.body.category_id;
    const limit = req.body.limit
    if (category_id === '3' || category_id === '5' || category_id === '9') {
      const videotype = req.body.videotype==='Passion Play original'? "Kids Knowledge":req.body.videotype;
      if (videotype && limit) {
        con.connect(function (err) {
          if (err) throw err;
          query = `select * from admin_movie_table WHERE category_id=? AND video_type like '%${videotype}%'  ORDER BY release_date DESC LIMIT ${Number(limit)} `
          // con.query(`SELECT * FROM admin_movie_table WHERE video_type= ? AND status='1' LIMIT ${Number(limit)}`, [videotype], function (err, result, fields) {
          con.query(query, [category_id,videotype], function (err, result, fields) {
            if (err) {
              res.status(404).send({
                msg: 'Invalid Request',
                err: err
              })
            }
            else {
              // New Work 
               const query1 = `SELECT * FROM admin_show_table WHERE status= ? AND show_type like '%${videotype}%'  LIMIT 10`
                con.query(query1, [1], function (error, showrtableesult) {
                    if (error) {
                        res.json({
                            message: 'Invalid Request',
                            error: error,
                            success: false
                        })
                    }
                    else {
                       if (showrtableesult.length > 0) {
                        con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                        if (err) {
                            res.send({
                                msg: 'Invalid Result',
                                err:err
                            })
                        }
                        else {
                            if (seasontableresult.length > 0) {
                                con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                                    if (err) {
                                        res.send({
                                            msg: 'Invalid Result',
                                            err:err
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
                      
                                            return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                        }
                                        else {
                      
                                           return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                        }
                                     }
                                  })
                                  }
                                  else {
                                      return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                      
                                  }
                      
                              }
                      
                          });
                      
                                          }
                                          else {
                                              return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                          }
                     
                   
                       
                    }
                })
             
              // End New Work
              // res.status(200).send({
              //   msg: 'list find success',
              //   type:'movies',
              //   result: result
              // })
            }
          });

        });
      }
      else {
        res.json({
          msg: 'Request Data Empty'
        })
      }
    }
    else if (category_id === '4') {
      const show_type = req.body.videotype==='Passion Play original'? "Kids Knowledge":req.body.videotype;;
      if (show_type && limit) {
        con.connect(function (err) {
          if (err) throw err;
          con.query(`SELECT * FROM admin_show_table WHERE show_type like '%${show_type}%' ORDER BY release_date DESC LIMIT ${Number(limit)}`, function (err, showrtableesult, fields) {
            if (err) {
              res.send({
                msg: 'Invalid Result',
                err: err
              })
            }
            else {
              if (showrtableesult.length > 0) {
                con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                  if (err) {
                    res.send({
                      msg: 'Invalid Result',
                    })
                  }
                  else {
                    if (seasontableresult.length > 0) {
                      con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                        if (err) {
                          res.send({
                            msg: 'Invalid Result',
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
                              msg: 'list find success',
                              type:'web show',
                              result: showrtableesult
                            })
                          }
                          else {
                            res.send({
                              msg: 'list find success',
                              type:'web show',
                              result: showrtableesult
                            })
                          }
                        }
                      })


                    }
                    else {
                      res.send({
                        msg: 'list find success',
                        type:'web show',
                        result: showrtableesult
                      })

                    }

                  }

                });

              }
              else {
                res.send({
                  msg: 'List Empty'
                })
              }


            }

          });
        });
      }
      else {
        res.json({
          msg: 'Request Data Empty'
        })
      }
    }
    else{
      res.json({
        msg:'Invalid Request'
      })
    }
  }
  catch (err) {
    res.status(404).send({
      msg: 'Invalid Request',
      err: err
    })
  }
});
// USE
router.post('/fetchhomeCrouselvideotype_view_allList', async (req, res, next) => {
  try {
    const category_id = req.body.category_id;
    // const limit = req.body.limit
    if (category_id === '3' || category_id === '5' || category_id === '9') {
      const videotype = req.body.videotype==='Passion Play original'? "Kids Knowledge":req.body.videotype;
      if (videotype) {
        con.connect(function (err) {
          if (err) throw err;
          query = `select * from admin_movie_table WHERE category_id=? AND video_type like '%${videotype}%' ORDER BY release_date DESC`
          // con.query(`SELECT * FROM admin_movie_table WHERE video_type= ? AND status='1' LIMIT ${Number(limit)}`, [videotype], function (err, result, fields) {
          con.query(query, [category_id,videotype], function (err, result, fields) {
            if (err) {
              res.status(404).send({
                msg: 'Invalid Request',
                err: err
              })
            }
            else {
               // New Work 
               const query1 = `SELECT * FROM admin_show_table WHERE status= ? AND show_type like '%${videotype}%'  LIMIT 10`
                con.query(query1, [1], function (error, showrtableesult) {
                    if (error) {
                        res.json({
                            message: 'Invalid Request',
                            error: error,
                            success: false
                        })
                    }
                    else {
                       if (showrtableesult.length > 0) {
                        con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                        if (err) {
                            res.send({
                                msg: 'Invalid Result',
                                err:err
                            })
                        }
                        else {
                            if (seasontableresult.length > 0) {
                                con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                                    if (err) {
                                        res.send({
                                            msg: 'Invalid Result',
                                            err:err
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
                      
                                            return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                        }
                                        else {
                      
                                           return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                        }
                                     }
                                  })
                                  }
                                  else {
                                      return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                      
                                  }
                      
                              }
                      
                          });
                      
                                          }
                                          else {
                                              return res.status(200).send({
                                              msg: 'list find success',
                                              type: 'movies',
                                              result: result,
                                              webseries: showrtableesult
                                              })
                                          }
                     
                   
                       
                    }
                })
             
              // res.status(200).send({
              //   msg: 'list find success',
              //   type:'movies',
              //   result: result
              // })
            }
          });

        });
      }
      else {
        res.json({
          msg: 'Request Data Empty'
        })
      }
    }
    else if (category_id === '4') {
      const show_type = req.body.videotype==='Passion Play original'? "Kids Knowledge":req.body.videotype;;
      if (show_type) {
        con.connect(function (err) {
          if (err) throw err;
          con.query(`SELECT * FROM admin_show_table WHERE show_type like '%${show_type}%' ORDER BY release_date DESC`, function (err, showrtableesult, fields) {
            if (err) {
              res.send({
                msg: 'Invalid Result',
                err: err
              })
            }
            else {
              if (showrtableesult.length > 0) {
                con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                  if (err) {
                    res.send({
                      msg: 'Invalid Result',
                    })
                  }
                  else {
                    if (seasontableresult.length > 0) {
                      con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                        if (err) {
                          res.send({
                            msg: 'Invalid Result',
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
                              msg: 'list find success',
                              type:'web show',
                              result: showrtableesult
                            })
                          }
                          else {
                            res.send({
                              msg: 'list find success',
                              type:'web show',
                              result: showrtableesult
                            })
                          }
                        }
                      })


                    }
                    else {
                      res.send({
                        msg: 'list find success',
                        type:'web show',
                        result: showrtableesult
                      })

                    }

                  }

                });

              }
              else {
                res.send({
                  msg: 'List Empty'
                })
              }


            }

          });
        });
      }
      else {
        res.json({
          msg: 'Request Data Empty'
        })
      }
    }
    else{
      res.json({
        msg:'Invalid Request'
      })
    }
  }
  catch (err) {
    res.status(404).send({
      msg: 'Invalid Request',
      err: err
    })
  }
});


router.post('/gethomevideotypeListbyvideo_type', async (req, res, next) => {
  try {
    const videotype = req.body.videotype;
    if(videotype){
    con.connect(function (err) {
      if (err) throw err;
      query=`select * from admin_movie_table WHERE video_type like '%${videotype}%' AND status= ?`
      con.query(query,["1"],function (err, result, fields) {
        if (err) {
          res.status(404).send({
            msg: 'Something Error',
            err: err
          })
        }
        else {
          res.status(200).send({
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
    res.status(404).send({
      msg: 'Request Rejected',
      err: err
    })
  }
});

router.post('/', async (req, res, next) => {
  try {
    const videoid = req.body.videoid;

    if (!videoid || videoid === '') {
      res.status(404).send({
        msg: 'Something Error',
      })
    }
    else {
      con.connect(function (err) {
        if (err) throw err;
        con.query(`SELECT * FROM admin_movie_table where id=${videoid} LIMIT ${0}`, function (err, result, fields) {
          if (err) {
            res.status(404).send({
              msg: 'Something Error',
              err: err
            })
          }
          else {
            res.status(200).send({
              msg: 'list find success2',
              result: result
            })
          }
        });

      });

    }
  }
  catch (err) {
    console.log(err)
    res.status(404).send({
      msg: 'Request Rejected',
      err: err
    })
  }
})
router.post("/getmoviedetail_video_id", (req, res) => {
  try {
    const video_id = req.body.video_id;
    if (!video_id) {
      res.status(404).send({
        msg: "InValid Request",
      });
    } else {
      con.connect(function (err) {
        if (err) throw err;

        con.query(
          `SELECT * FROM admin_movie_table WHERE  id=${video_id}`,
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
module.exports = router;
