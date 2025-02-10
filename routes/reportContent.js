const express = require('express');
const router = express.Router();
const reportContentController=require('../controllers/reportContent/reportContent')
router.post('/reportContent',reportContentController.reportContent);
module.exports = router;

