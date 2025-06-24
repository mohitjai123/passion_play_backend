const express = require("express");
const router = express.Router();
var DeleteController = require("../../controllers/DeleteAccount/deleteController");
router.post("/delete-account", DeleteController.updateAccount);
module.exports = router;