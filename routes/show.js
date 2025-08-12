var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
const con = require('../config/db_config');

// var con = mysql.createConnection({
//     host: "localhost",
//     user: "kidzjoy_root",
//     password: "kidsflixx@786$",
//     database: "kidzjoy_kidsflixx"
// });
// var con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "Test@12345",
//     database: "kidsflixx"
//   });
router.get('/showList', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            // con.query("SELECT a.id, a.title, a.category_id,a.status as showvideostatus, a.subcategory_id, b.name as subcategory_name FROM admin_show_table a JOIN subcategory b ON a.subcategory_id= b.id;", function (err, result, fields) {
            con.query(
            "SELECT id, title, category_id,subcategory_id, status AS showvideostatus FROM admin_show_table",
            function (err, result, fields) { 
            if (err) {
                    res.send({
                        msg: 'list empty'
                    })
                }
                else {
                    // console.log(result);
                    // filterdata = result.filter((thing, index, self) =>
                    //     index === self.findIndex((t) => (
                    //         t.subcategory_id === thing.subcategory_id
                    //     ))
                    // )
                    // res.send({
                    //     msg: 'list find success',
                    //     result: filterdata.filter(el => {
                    //         return el.showvideostatus == "1"
                    //     })
                    // })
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
router.get('/showListwithDetail', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(`SELECT * FROM admin_show_table  WHERE status=${'1'}`, function (err, showrtableesult, fields) {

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
                            msg: 'List Empty'
                        })
                    }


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
});

// get show detail by subcategory_id
router.get('/showListwithDetail/:subcategory_id', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(`SELECT * FROM admin_show_table  WHERE status=? AND subcategory_id=?`,["1",req.params.subcategory_id], function (err, showrtableesult, fields) {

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
                            msg: 'List Empty'
                        })
                    }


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
});

// find showDEtail By showId
router.post('/findshowdetailbyshowid/:id', (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;


            con.query(`SELECT * FROM admin_show_table WHERE id=${req.params.id}`, function (err, doc, fields) {

                if (err) {
                    res.send({
                        msg: 'Something Error',
                    })
                }
                else {
                    con.query("SELECT a.id, a.add_show_language_id as show_id, a.language_id as languageid,b.name as languagename FROM admin_show_language_mapping a JOIN languages b ON a.language_id= b.id;", function (err, result, fields) {

                        if (err) {
                            res.send({
                                msg: 'Something Error',

                            })
                        }
                        else {
                            const language = [];
                            result.forEach(el => {
                                if (el.show_id == req.params.id) {
                                    language.push(el.languagename)
                                }
                            })
                            con.query("SELECT a.id, a.show_id, a.content_id as contentid,b.name as contenttypename FROM admin_show_content_mapping a JOIN content_type b ON a.content_id= b.id;", function (err, contentresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: 'something Error'
                                    })
                                }
                                else {
                                    const contenttype = [];
                                    contentresult.forEach(el => {
                                        if (el.show_id == req.params.id) {
                                            contenttype.push(el.contenttypename)
                                        }
                                    })
                                    con.query(`SELECT * FROM admin_show_season_table WHERE show_id=${req.params.id}`, function (err, seasonlist, fields) {
                                        if (err) {
                                            res.send({
                                                msg: 'Something Error'
                                            })
                                        }
                                        else {

                                            res.send({
                                                msg: 'list find success',
                                                result: {
                                                    showdetail: doc,
                                                    contenttype: contenttype,
                                                    language: language,
                                                    seasonlist: seasonlist
                                                }

                                            })
                                        }

                                    });


                                }

                            });

                        }

                    });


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
//  find firstseason showdetail By showid
router.post('/findfirstseasonshowdetailByshowid/:id', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM admin_show_season_table WHERE show_id= ? AND season_number= ? AND status='1' `,[req.params.id,'SE 1'], function (err, result, fields) {
                if (err) {
                    res.send({
                        msg: 'Error',
                        err:err
                    })
                }
                else {
                    if (result.length > 0) {
                        con.query(`SELECT * FROM admin_episode_table WHERE season_id= ? AND status= '1' `,[result[0].id], function (err, detail, fields) {
                            if (err) {
                                res.send({
                                    msg: 'Error',
                                    err:err
                                })
                            }
                            else {
                                if (detail.length > 0 && result.length > 0) {

                                    res.send({
                                        msg: 'list find success',
                                        result: {
                                            seasondetail: result,
                                            episodedetail: detail
                                        },

                                    })
                                }

                                else {
                                    res.send({
                                        msg: 'Empty List'
                                    })
                                }


                            }

                        });
                    }
                    else {
                        res.send({
                            msg: 'Empty List',

                        })
                    }


                }

            });

        });
    } catch (err) {
        res.send({
            msg: 'Invalid Request',
            err:err
        })
    }
})
router.get('/findallseasonbyshowid/:id', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM admin_show_season_table WHERE show_id=${req.params.id}`, function (err, result, fields) {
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
});

// findEpisodeListBy seasonId

router.post('/findEpisodeListBySeasonid/:id', async (req, res) => {
    try {
        con.connect(function (err) {
            if (err) throw err;
            // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT * FROM admin_episode_table WHERE season_id=${req.params.id}`, function (err, result, fields) {
                if (err) {
                    res.send({
                        msg: 'Error'
                    })
                }
                else {
                    if (result.length == 0) {
                        res.send({
                            msg: 'List Empty'
                        })
                    }
                    else {
                        res.send({
                            msg: 'list find success',
                            result: result.filter(el => {
                                return el.status == '1'
                            })

                        })
                    }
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
});

// find show listwith detail by video_type trending demand and etc...
router.post('/GetshowVideoTypeListwithDetail', async (req, res) => {
    try {
        const show_type = req.body.show_type;
        if (!show_type || show_type === '') {
            res.send({
                msg: 'Epmty Request',
            })
        }
        else {
            con.connect(function (err) {
                if (err) throw err;
                con.query(`SELECT * FROM admin_show_table  WHERE status=${'1'}`, function (err, showrtableesult, fields) {

                    if (err) {
                        res.send({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        if (showrtableesult.length > 0) {
                            con.query(`SELECT * FROM admin_show_season_table WHERE status=${'1'};`, function (err, seasontableresult, fields) {
                                if (err) {
                                    res.send({
                                        msg: 'Invalid Request',
                                        err: err
                                    })
                                }
                                else {
                                    if (seasontableresult.length > 0) {
                                        con.query(`SELECT * FROM admin_episode_table WHERE status=${'1'};`, function (err, episodetableresult, fields) {
                                            if (err) {
                                                res.status(404).send({
                                                    msg: 'Invalid Request',
                                                    err: err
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

                                                    res.status(200).send({
                                                        msg: 'show List Find',
                                                        result: showrtableesult.filter(el => {
                                                            return el.show_type === show_type
                                                        })
                                                    })
                                                }
                                                else {

                                                    res.status(200).send({
                                                        msg: 'show List Find & episode list empty',
                                                        result: showrtableesult.filter(el => {
                                                            return el.show_type === show_type
                                                        })
                                                    })
                                                }
                                            }
                                        })


                                    }
                                    else {
                                        res.status(200).send({
                                            msg: 'show List Find and seasonList empty',
                                            result: showrtableesult.filter(el => {
                                                return el.show_type === show_type
                                            })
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
    }
    catch (err) {
        console.log('Error' + err)
        res.status(404).send({
            msg: 'something error',
            err: err
        })
    }
});




module.exports = router;

