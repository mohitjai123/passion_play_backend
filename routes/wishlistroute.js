var mysql = require("mysql2");
const express = require("express");
const router = express.Router();
var checkAuth = require("./middleware/verifyAuth");
const con = require('../config/db_config');
const wishlistcontroller = require('../controllers/wishlistController');


router.post('/add_wishlist',wishlistcontroller.add_wishlist);
router.post('/delete_wishlist',wishlistcontroller.delete_wishlist);
router.post('/findwishlist_video_status',wishlistcontroller.findwishlistVideo)
router.post('/getwishlist',wishlistcontroller.fetchwishVideoList);
router.post('/get_studentCorner_wishlist',wishlistcontroller.fetchStudentCornerwishVideoList);
router.post('/get_talentHunt_wishlist',wishlistcontroller.fetchTalentHUNTwishVideoList);
router.post('/get_series_wishlist',wishlistcontroller.fetchSeriesWishListVideo)

module.exports = router;