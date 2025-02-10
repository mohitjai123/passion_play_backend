const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const UserLikeController = require('../controllers/UserLikeController');

// router.post('/Create_User_like',UserLikeController.create_user_like);
router.post('/adduserlike',UserLikeController.adduserLike);
router.post('/adduserdislike',UserLikeController.adduserdislike);
router.post('/removeuserlike',UserLikeController.removeUserLike);
router.post('/removeuserdislike',UserLikeController.removeUserdisLike);
router.post('/videolikenumber',UserLikeController.videoLikenumber);
router.post('/findvideoLikeUnlikeStatus',UserLikeController.findvideoLikeUnlikeStatus);





module.exports = router;
