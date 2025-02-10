// var db = require('../config/database')
var db = require("../../config/database");
const reportContent=db.reportContent


exports.reportContent = async (req, res) => {



    try {
  
     
  
      const data = {
  
        reportId: req.body.reportId,
  
        categoryId: req.body.categoryId,
  
        subcategoryId:req.body.subcategoryId,
  
        videoId: req.body.videoId,
  
        reportingReason: req.body.reportingReason,
  
        reportedby:req.body.reportedby,
  
        videOwnerUserid:req.body.videOwnerUserid,
  
        createDate:req.body.createDate,
  
        modifiedDate:req.body.modifiedDate
  
      };
  
      let save_data = await reportContent.create(data)
  
        .then((response) => {
  
          res.status(200).json({
  
            success: true,
  
            msg: "User Created Successfully",
  
            result: response,
  
          });
  
        })
  
        .catch((err) => {
  
          console.log(err)
  
        });
  
    } catch (err) {
  
      console.log("error occured", err);
  
    }
  
  };
  
  