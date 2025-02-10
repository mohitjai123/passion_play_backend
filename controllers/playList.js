
var mysql = require("mysql2");
var db = require('../config/database')
const PlayList = db.playlist;
const PLayListItem = db.playlistitem
const con = require('../config/db_config');

// var con = mysql.createConnection({
//     host: "localhost",
//     user: "kidzjoy_root",
//     password: "kidsflixx@786$",
//     database: "kidzjoy_kidsflixx"
// });


var create_user_playlist = async (req, res) => {
    try {

        let data = await PlayList.create({
            user_id: req.body.user_id,
            playlist_name: req.body.playlist_name
        })
            .then((response_result) => {

                res.json({
                    msg: "PlayList Create Success",
                    result: response_result,
                });
            })
            .catch((err) => {
                res.json({
                    msg: "PlayList Create Faild",
                    err: err,
                });
            });
        await data.save();
    } catch (err) {
        res.json({
            msg: "PlayList Create Faild",
            err: err
        });
    }

}

var create_user_playlist_item = async (req, res) => {
    try {

        let data = await PLayListItem.create({
            user_id: req.body.user_id,
            playlist_id: req.body.playlist_id,
            content_id: req.body.content_id,
            category_id: req.body.category_id,
            subcategory_id: req.body.subcategory_id,
            playlist_name: req.body.playlist_name
        })
            .then((response) => {
                res.json({
                    msg: "PlayList Item Create Success",
                    playlistItem: response,

                });
            })
            .catch((err) => {
                res.json({
                    msg: "PlayList Item Create  Faild !",
                    err: err,
                });
            });
        await data.save();
    } catch (err) {
        console.log(err);
        res.json({
            msg: "PlayList Item Create  Faild !",
            err: err
        });
    }

}

// get playlist by userid

var getplaylist_by_userId = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const song_id = req.body.song_id;
        if(user_id && song_id){
        con.connect(function (err) {
            if (err) throw err;
            con.query(`SELECT * FROM playlists WHERE user_id=?`,[user_id],
                function (err, result, fields) {
                    if (err) {
                        res.send({
                            msg: "Invalid Request",
                            err: err,
                        });
                    } else {
                            con.query(
                                `SELECT * FROM playlistitems WHERE user_id=? AND content_id=?`,[user_id, song_id],
                                function (err, playlistitemresult, fields) {
                                    if (err) {
                                        res.send({
                                            msg: "Invalid Request",
                                            err: err,
                                        });
                                    } else {
                                        if (playlistitemresult.length > 0) {
                                           result.map(el=>(
                                                playlistitemresult.forEach(ele=>{
                                                    if(parseInt(el.id)===parseInt(ele.playlist_id)){
                                                        el.addplaylist=true,
                                                        el.playListitem_id=ele.id
                                                    }
                                                    else{
                                                        // el.addplaylist=false  
                                                    }
                                                })
                                            ));
                                            result.forEach(els=>{
                                                if(!els.addplaylist){
                                                    els.addplaylist=false
                                                    els.playListitem_id=null
                                                }
                                            })
                            
                                            // const ResultArrayObjOne = result.filter(({ id: id }) => !playlistitemresult.some(({ playlist_id: playlist_id }) => playlist_id == id));
                                            res.send({
                                                msg: "list find success",
                                                playList: result,
                                                playlistitem: playlistitemresult

                                            });
                                        }
                                        else {
                                            result.forEach(els=>{
                                                if(!els.addplaylist){
                                                    els.addplaylist=false
                                                    els.playListitem_id=null
                                                }
                                            })
                                            res.send({
                                                msg: "list find success",
                                                playList: result,
                                                playlistitem: []
                                            });
                                        }

                                    }
                                }
                            );
                    }
                }
            );
        });
        }
        else{
            res.send({
                msg:'Request Data Empty',
            })
        }   
    } catch (err) {
        console.log(err)
        res.send({
            msg: "Invalid Request",
            err: err,
        });
    }
};
// get playlistitem by  playlistid
var getplaylistitembyplaylistid = async (req, res) => {
    try {
        const playlistItem_id = req.body.playlistItem_id;
        if (playlistItem_id) {
            con.connect(function (err) {
                if (err) {
                    res.json({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    const query = `SELECT * FROM playlistitems WHERE id=?`;
                    con.query(query, [playlistItem_id]),
                        function (err, result, fields) {
                            if (err) {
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
                        }

                }
            })
        }
        else {
            res.json({
                msg: 'Request Data Empty'
            })
        }
    }
    catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "Error",
            err: err
        });
    }
}

// delete Plylist
var deleteplaylistitem_by_userId = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const playlist_id = req.body.playlist_id
        if (user_id && playlist_id) {
            con.connect(function (err) {
                if (err) throw err;
                con.query(
                    `DELETE  FROM playlistitems WHERE user_id= ? AND id= ?`, [user_id, playlist_id],
                    function (err, result, fields) {
                        if (err) {
                            res.send({
                                msg: "Not Found",
                                err: err
                            });
                        } else {
                            res.send({
                                msg: "delete Success",
                                result: result
                            });
                        }
                    }
                );
            });
        }
        else {
            res.send({
                msg: "Request Data Empty",
            });
        }

    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "Error",
            err: err
        });
    }
}
// delete Plylist
var deleteplaylist_by_userId = async (req, res) => {
    try {
        const user_id = req.body.user_id;
        const playlist_id = req.body.playlist_id
        if (user_id && playlist_id) {
            con.connect(function (err) {
                if (err) throw err;
                con.query(
                    `DELETE  FROM playlists WHERE user_id= ? AND id= ?`, [user_id, playlist_id],
                    function (err, result, fields) {
                        if (err) {
                            res.send({
                                msg: "Not Found",
                                err: err
                            });
                        } else {
                            res.send({
                                msg: "delete Success",
                                result: result
                            });
                        }
                    }
                );
            });
        }
        else {
            res.send({
                msg: "Request Data Empty",
            });
        }

    } catch (err) {
        console.log("Error" + err);
        res.send({
            msg: "Error",
            err: err
        });
    }
}
module.exports = {
    create_user_playlist, create_user_playlist_item, getplaylist_by_userId, deleteplaylistitem_by_userId, deleteplaylist_by_userId,
    getplaylistitembyplaylistid
}