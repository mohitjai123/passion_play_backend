const dotenv = require('dotenv');
dotenv.config();
var db = require('../config/database')
const con = require('../config/db_config');
var categoryServices = require('../service/categoryServices');
const Category_type = require('../config/Category_type_config');


var getcategoryVideoList = async (req, res) => {
    try {
        const category_id = req.params.category_id;
        if (category_id === Category_type.Movie || category_id === Category_type.short_films) {
            const categorystatus = await categoryServices.checkCategoryStatus(category_id);
            if (categorystatus.length > 0) {
                con.connect(function (err) {
                    if (err) throw err;
                    const query = `SELECT	*
            FROM admin_movie_table
            WHERE category_id=? AND (subcategory_id IN (SELECT id
                                       FROM subcategory
                                       WHERE status = "1"))
            `
                    con.query(query, [category_id, "1"], function (err, result) {
                        if (err) {
                            res.json({
                                msg: 'Invalid Request',
                                err: err
                            })
                        }
                        else {
                            res.json({
                                msg: 'success',
                                type: "movies",
                                result: result
                            })
                        }
                    })
                })
            }
            else {

                res.json({
                    msg: 'Data Not Found'
                })
            }
        }
        else if (category_id === Category_type.student_corner) {
            con.connect(function (err) {
                if (err) throw err;
                const query = `SELECT	*
                FROM student_corner
                WHERE category_id=? AND (subcategory_id IN (SELECT id
                                           FROM subcategory
                                           WHERE status = "1"))
                `
                con.query(query, [category_id, "1"], function (err, result) {
                    if (err) {
                        res.json({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        res.json({
                            msg: 'success',
                            type: "student corner",
                            result: result
                        })
                    }
                })
            })
        }
        else if (category_id === Category_type.TalentHunt) {
            con.connect(function (err) {
                if (err) throw err;
                const query = `SELECT	*
                FROM videoUploads
                WHERE category_id=?
                AND status = "1"
                AND (subcategory_id IN (SELECT id
                                           FROM subcategory
                                           WHERE status = "1"))
                `
                con.query(query, [category_id, "1"], function (err, result) {
                    if (err) {
                        res.json({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        result.forEach(ele => {
                            ele.video_url = `${process.env.TALNETHUNT_BASEURL}/videostream/${ele.video}`
                            ele.image_url = `${process.env.TALNETHUNT_BASEURL}/fetchUplaodImage/${ele.image}`
                        })
                        res.json({
                            msg: 'success',
                            type: "talent hunt",
                            result: result
                        })
                    }
                })
            })
        }
        else if (category_id === Category_type.web_show) {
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
                                                        type: "web show",
                                                        result: showrtableesult
                                                    })
                                                }
                                                else {

                                                    res.send({
                                                        msg: 'show List Find & episode list empty',
                                                        type: "web show",
                                                        result: showrtableesult
                                                    })
                                                }
                                            }
                                        })


                                    }
                                    else {
                                        res.send({
                                            msg: 'show List Find and seasonList empty',
                                            type: "web show",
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
                msg: 'Invalid Request'
            })
        }

    } catch (err) {
        res.json({
            msg: "Invalid Request",
            err: err
        });
    }

}

module.exports = {
    getcategoryVideoList
}