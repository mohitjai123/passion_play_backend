var mysql = require("mysql2");
var db = require('../config/database')
const user_comments = db.user_comments
const con = require('../config/db_config');

var create_user_comment = async (req, res) => {
    try {
        const dateObj = new Date();
        console.log(dateObj)
        let data = await user_comments.create({
            user_id: req.body.user_id,
            comment_text: req.body.comment_text,
            like: 0,
            unlike: 0,
            content_id: req.body.content_id,
            status: '0',
            date:dateObj,
            category_id:req.body.category_id
        })
            .then((response_result) => {

                res.json({
                    msg: "PlayList Create Success",
                    result: response_result,
                });
            })
            .catch((err) => {
                res.json({
                    msg: "Invalid Request",
                    err: err,
                });
            });
        await data.save();
    } catch (err) {
        res.json({
            msg: "Invalid Request",
            err: err
        });
    }

}
var addlikecomment = async (req, res) => {
    try {
        const id = req.body.comment_id
        const number=req.body.number
        let data = await user_comments.increment('like', { by: number, where: { id: id } })
            .then(response => {
                console.log(response)
                res.json({
                    msg: 'ADD Likes Success',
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
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var adddislikecomment = async (req, res) => {
    try {
        const id = req.body.comment_id;
        const number=req.body.number

        let data = await user_comments.increment('unlike', { by: number, where: { id: id } })
            .then(response => {
                console.log(response)
                res.json({
                    msg: 'ADD unLikes Success',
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
    catch (err) {
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var updateComment = async (req, res) => {
    try {
        const id = req.body.comment_id
        const comment_text = req.body.comment_text;
        const category_id=req.body.category_id;
        con.connect(function (err) {
            if (err) throw err;
            const query = `UPDATE user_comments SET comment_text =?  WHERE id =? AND category_id=?`;
            con.query(query, [comment_text, id,category_id], function (err, result) {
                if (err) {
                    res.json({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    res.json({
                        msg: 'Comment Update Success',
                        result: result
                    })

                }
            })
        })
    }
    catch (err) {

    }
}
var deleteComment = async (req, res) => {
    try {
        const id = req.body.comment_id;
        const category_id= req.body.category_id
        con.connect(function (err) {
            if (err) throw err;
            const query = `DELETE FROM user_comments WHERE id=? AND category_id=? ;`;
            con.query(query, [id,category_id], function (err, result) {
                if (err) {
                    res.json({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    res.json({
                        msg: 'Delete Success',
                        result: result
                    })

                }
            })
        })
    }
    catch (err) {
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}
var FetchCommentList = async (req,res) => {
    try{
         const content_id=req.params.content_id;
         const category_id=req.params.category_id;
        con.connect(function(err){
            if (err) throw err;
            const query = `SELECT cm.id,cm.user_id,cm.comment_text,cm.content_id,cm.like,cm.unlike,cm.date,cm.time,cm.status,cu.name as user_name,cu.profileimagepath as user_image_path From user_comments cm INNER JOIN customers cu ON(cm.user_id=cu.id AND cm.content_id=? AND cm.category_id=? )`;
            con.query(query, [content_id,category_id], function (err, result) {
                if (err) {
                    console.log(err)
                    res.json({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    res.json({
                        msg: 'List Find Success',
                        result: result
                    })

                }
            })
        })
    }
    catch(err){
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}

module.exports = {
    create_user_comment, addlikecomment, adddislikecomment, updateComment, deleteComment,FetchCommentList
}