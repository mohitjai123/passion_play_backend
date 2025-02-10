var mysql = require('mysql2');
const express = require('express');
const router = express.Router();
const con = require('../config/db_config');

// for Home Crousel Series Type Crousel

router.post('/getshow_typeList', async (req, res) => {
    const show_type = req.body.show_type;
    const limit = req.body.limit
    try {
        if (show_type && limit) {
            con.connect(function (err) {
                if (err) throw err;
                con.query(`SELECT * FROM admin_show_table WHERE show_type like '%${show_type}%' LIMIT ${Number(limit)}`, function (err, showrtableesult, fields) {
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
        else {
            res.json({
                msg: 'Request Data Empty'
            })
        }
    }
    catch (err) {
        console.log('Error' + err)
        res.send({
            msg: 'Invalid Result',
            err: err
        })
    }

});

// form Home Crousel Api List
router.get('/getshowList', async (req, res) => {

    try {
        con.connect(function (err) {
            if (err) throw err;
            con.query(`SELECT * FROM admin_show_table WHERE status= ?  LIMIT 10`, ["1"], function (err, showrtableesult, fields) {
                if (err) {
                    res.send({
                        msg: 'Invalid Result',
                        err:err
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
            msg: 'Invalid Result',
        })
    }

});

module.exports = router;
