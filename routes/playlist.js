const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const PlayListController = require('../controllers/playList');


router.post('/create_user_playlist',PlayListController.create_user_playlist);
router.post('/create_user_item_playlist',PlayListController.create_user_playlist_item);
router.post('/getplaylist_by_userId',PlayListController.getplaylist_by_userId);
router.post('/getplaylistItem_by_playlistid',PlayListController.getplaylistitembyplaylistid);
router.post('/deleteplaylist_by_userid',PlayListController.deleteplaylist_by_userId);
router.post('/deleteplaylistItem_by_userid',PlayListController.deleteplaylistitem_by_userId)

module.exports = router;
