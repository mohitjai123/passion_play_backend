const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const CommentController = require('../controllers/commentController');

router.get('/getCommentlist/:category_id/:content_id',CommentController.FetchCommentList);
router.post('/Create_User_comment',CommentController.create_user_comment);
router.post('/commentlike',CommentController.addlikecomment);
router.post('/commentdislike',CommentController.adddislikecomment);
router.post('/updatecomment',CommentController.updateComment);
router.post('/deletecomment',CommentController.deleteComment);

module.exports = router;
