var mysql = require("mysql2");
var db = require('../config/database')
const user_comments = db.user_likes;
const con = require('../config/db_config');

var adduserLike = async (req, res) => {
    try {
        const requestdata = {
            user_id: req.body.user_id,
            userlike: 1,
            unlike: 0,
            content_id: req.body.content_id,
            status: '0',
            category_id: req.body.category_id,
            subcategory_id: req.body.subcategory_id
        }
        const project = await user_comments.findOne({
            where: {
                user_id: requestdata.user_id,
                category_id: requestdata.category_id, content_id: requestdata.content_id,
            }
        });
        if (project === null) {
            console.log('Not found!');
            let data = await user_comments.create(requestdata)
                .then((response_result) => {

                    res.json({
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    res.json({
                        msg: "Invalid Request",
                        err: err,
                    });
                });
            // await data.save();            
        } else {

            let data = await user_comments.update({ userlike: 1, unlike: 0 }, {
                where: {
                    user_id: requestdata.user_id,
                    category_id: requestdata.category_id, content_id: requestdata.content_id,
                }
            })
                .then((response_result) => {

                    res.json({
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    res.json({
                        msg: "Invalid Request",
                        err: err,
                    });
                });
        }
    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var adduserdislike = async (req, res) => {
    try {
        const requestdata = {
            user_id: req.body.user_id,
            category_id: req.body.comment_text,
            userlike: 0,
            unlike: 1,
            content_id: req.body.content_id,
            status: '0',
            category_id: req.body.category_id,
            subcategory_id: req.body.subcategory_id
        }
        const project = await user_comments.findOne({
            where: {
                user_id: requestdata.user_id,
                category_id: requestdata.category_id, content_id: requestdata.content_id,
            }
        });
        if (project === null) {
            console.log('Not found!');
            let data = await user_comments.create(requestdata)
                .then((response_result) => {

                    res.json({
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    res.json({
                        msg: "Invalid Request",
                        err: err,
                    });
                });
            // await data.save();            
        } else {

            let data = await user_comments.update({ userlike: 0, unlike: 1 }, {
                where: {
                    user_id: requestdata.user_id,
                    category_id: requestdata.category_id, content_id: requestdata.content_id,
                }
            })
                .then((response_result) => {

                    res.json({
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    res.json({
                        msg: "Invalid Request",
                        err: err,
                    });
                });
        }
    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var removeUserLike = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const category_id = req.body.category_id;
        const content_id = req.body.content_id
        const project = await user_comments.findOne({
            where: {
                user_id: user_id, category_id: category_id, content_id: content_id
            }
        });
        if (project === null) {
            console.log(err)
            res.json({
                msg: 'Invalid Request'
            })

        } else {
            const userlike = project.userlike;
            const unlike = project.unlike
            if (unlike === 0) {
                await user_comments.destroy({
                    where: {
                        user_id: user_id, category_id: category_id, content_id: content_id
                    }
                })
                    .then(response => {
                        res.send({
                            msg: 'Success',
                            result: response
                        })
                    })
                    .catch(err => {
                        console.log(err)
                        res.json({
                            msg: 'Invalid Request',
                            err: err
                        })
                    })

            }
            else if (unlike === 1) {
                let data = await user_comments.update({ userlike: 0 }, {
                    where: {
                        user_id: user_id, category_id: category_id, content_id: content_id
                    }
                })
                    .then((response_result) => {

                        res.json({
                            msg: "Success",
                            result: response_result,
                        });
                    })
                    .catch((err) => {
                        res.json({
                            msg: "Invalid Request",
                            err: err,
                        });
                    });
            }

        }

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var removeUserdisLike = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const category_id = req.body.category_id;
        const content_id = req.body.content_id
        const project = await user_comments.findOne({
            where: {
                user_id: user_id, category_id: category_id, content_id: content_id
            }
        });
        if (project === null) {
            res.json({
                msg: 'Invalid Request'
            })

        } else {
            const userlike = project.userlike;
            const unlike = project.unlike
            if (userlike === 0) {
                await user_comments.destroy({
                    where: {
                        user_id: user_id, category_id: category_id, content_id: content_id
                    }
                })
                    .then(response => {
                        res.send({
                            msg: 'Success',
                            result: response
                        })
                    })
                    .catch(err => {
                        res.json({
                            msg: 'Invalid Request',
                            err: err
                        })
                    })

            }
            else if (userlike === 1) {
                let data = await user_comments.update({ unlike: 0 }, {
                    where: {
                        user_id: user_id, category_id: category_id, content_id: content_id
                    }
                })
                    .then((response_result) => {

                        res.json({
                            msg: "Success",
                            result: response_result,
                        });
                    })
                    .catch((err) => {
                        res.json({
                            msg: "Invalid Request",
                            err: err,
                        });
                    });
            }

        }

    }
    catch (err) {
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var videoLikenumber = async (req, res) => {
    try {
        const content_id = req.body.content_id;
        const category_id = req.body.category_id;
        const userlike = 1;
        const unlike = 1
        const { count, rows } = await user_comments.findAndCountAll({
            where: {
                content_id: content_id, category_id: category_id, userlike: userlike
            },

        })
        if (count !== null) {
            const unlikedata = await user_comments.findAndCountAll({
                where: {
                    content_id: content_id, category_id: category_id, unlike: unlike
                },

            });
            res.json({
                msg: 'Success',
                likeNumber: count,
                unlikenumber: unlikedata.count
            })
            console.log(unlikedata.count)

        }

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var findvideoLikeUnlikeStatus = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const category_id = req.body.category_id;
        const content_id = req.body.content_id;
        const project = await user_comments.findOne({
            where: {
                user_id: user_id, category_id: category_id, content_id: content_id
            }
        });
        if (project === null) {
            res.json({
                msg: 'Detail Not Found'
            })
        } else {
            res.json({
                msg: 'Success',
                result: project
            })
        }
    }
    catch (err) {
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}

module.exports = {
    adduserLike, adduserdislike,
    removeUserLike, removeUserdisLike,
    videoLikenumber,findvideoLikeUnlikeStatus
}