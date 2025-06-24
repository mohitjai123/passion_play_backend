const express = require('express');
const router = express.Router();
// const multer = require('multer');
const path = require('path');
// const { where } = require('sequelize/types');
var db = require('../config/database')
const fs = require('fs')
const VideoUpload = db.videoUpload;
const ContentTypedb = db.videoUploadContentType;
const Category =db.videocategory;
const SubCategory = db.videosubcategory;
const ContentType = db.contenttype;
var mysql = require('mysql2');
const con = require('../config/db_config');
const Category_type = require('../config/Category_type_config');
const EmailService = require('../service/EmailServices');

// fetch Talent Hunt SubcategoryList
router.get('/getTalentHuntsubcategorylist',async(req,res)=>{
    try{
        con.connect(function(err) {
            if (err) throw err;
            const query=`SELECT	* FROM subcategory WHERE category_id=? AND status=?` 
            con.query(query,[Category_type.TalentHunt,"1"], function (err, result, fields) { 
           if (err){
            res.send({
                msg:'Invalid Request',
                err:err   
            })
           }
           else{
            res.send({
                msg:'find success',
                result:result
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        res.send({
            msg:'Invalid Request',
            err:err
        })
    }
})

router.post('/findcategorynamebyid/:id', async (req, res) => {
        try{
            con.connect(function(err) {
                if (err) throw err;
               // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
                con.query(`SELECT categories.name FROM categories WHERE id=${req.params.id} `, function (err, result, fields) { 
               if (err){
                res.send({
                    msg:'list empty'   
                })
               }
               else{
                console.log(result);
                res.send({
                    msg:'find success',
                    result:result
                })
              }
              
                });
               
              }); 
        }
        catch(err){
            console.log('Error'+ err)
            res.send({
                msg:'something error'
            })
        }
    
    
})

// find subcategorynameby id

router.post('/findsubcategorynamebyid/:id', async (req, res) => {
    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query(`SELECT subcategory.name FROM subcategory WHERE id=${req.params.id} `, function (err, result, fields) { 
           if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
            console.log(result);
            res.send({
                msg:'find success',
                result:result
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'something error'
        })
    }


})
router.post('/uploadvideofile', async (req, res) => {

    try {
       
        console.log(req.body)
        const contenttype = req.body.contentType.split(',')
        var pic = req.files.videofile;
        var image = req.files.filename;
        pic.mv('./videos/videofiles' + pic.name, async function (err) {
            if (err) {
                res.json({
                    msg:`File Not Uploaded +${err}`
                })
            }
            else {
                try {
                    image.mv('./videofileimage/image' + image.name, async function (error) {
                        if (error) {
                            console.log(error)
                            res.json({
                                msg: `image not upload + ${error}`
                            })
                        }
                        else {
                            let data = await VideoUpload.create({
                                user_id: req.body.user_id,
                                title: req.body.title,
                        
                                category_id: req.body.category,
                                desc: req.body.desc,
                                subcategory_id: req.body.subcategory,
                               // contenttype_id: 'drama',
                                video: pic.name,
                                video_path: `/videos/videofiles/${pic.name}`,
                                image: image.name,
                                image_path: `/videofileimage/image/${image.name}`,
                                status:0
                            })
                            console.log(data.id)
                            await data.save();
                            const contentdetail = []
                            contenttype.forEach((item, index) => {
                                contentdetail[index] = {
                                    video_id:data.id,

                                    contenttype_id: item,
                                    //    category_id:data.category_id,
                                    user_id: data.user_id,

                                    category_id: data.category_id,
                                    // subcategory_id:data.subcategory_id,
                                    subcategory_id: data.subcategory_id,
                                   // contenttype_id:item,
                                }
                            })
                            console.log(contentdetail)
                            let content = await ContentTypedb.bulkCreate(contentdetail)
                            // await content.save()
                                                        return  res.send({ msg: 'Video Upload successfully!' });

                            const fetchsendemaildata=await EmailService.sendEmail()
                            console.log(fetchsendemaildata)
                            if(fetchsendemaildata.success===true){
                                res.send({ msg: 'Video Upload successfully!' });
                            }
                            else{
                                console.log('send email error')
                                res.send({ msg: 'Video Upload successfully!' }); 
                            }
                            console.log('save data')
                            
                        }
                    })

                }
                catch (err) {
                    console.log(err);
                    res.status(400).send({ err });
                }
            }
        })

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: `Error ,+ ${err}`,
        })
    }
})

router.post('/videolist/:id', async (req, res) => {

    try{
        con.connect(function(err) {
            if (err) throw err;
           // con.query("SELECT Orders.OrderID, Customers.CustomerName, Orders.OrderDate FROM Orders INNER JOIN Coustmers ON Order.CustomerID=Customers.Customers.CustomerID", function (err, result, fields) {
            con.query("SELECT videoUploads.id as id,videoUploads.user_id as user_id,videoUploads.category_id as category_id,videoUploads.subcategory_id as subcategory_id,videoUploads.title as title,videoUploads.video as video,videoUploads.video_path as video_path,videoUploads.image as image,videoUploads.desc as videodesc,videoUploads.image_path as image_path,videoUploads.status as status, categories.name as category_name,subcategory.name as subcategory_name from ((videoUploads RIGHT JOIN categories ON categories.id=videoUploads.category_id) RIGHT JOIN subcategory ON subcategory.id=videoUploads.subcategory_id);", function (err, result, fields) { 
                if (err){
            res.send({
                msg:'list empty'   
            })
           }
           else{
            console.log(result);
            res.send({
                msg:'find success',
                result:result.filter(el=>{
                    return el.user_id==req.params.id
                })
            })
          }
          
            });
           
          }); 
    }
    catch(err){
        console.log('Error'+ err)
        res.send({
            msg:'something error'
        })
    }
})
/// contenttypelist by videoid
router.post('/videoContentTypeListByvideoid/:id', async (req, res) => {
    try {
        let data = await ContentTypedb.findAll({
            where:{video_id:req.params.id}
        })
        if (data.length > 0) {
            const filterdata=[]
            data.forEach((el,index)=>{
                filterdata[index]=el.contenttype_name
            })
            res.json({
                msg: "List Success",
                data: filterdata
            })
        }
        else {
            res.json({
                msg: 'list Empty'
            })
        }

    }
    catch(err) {
                res.json({
            msg: 'Error'
        })
    }

})
router.post('/UploadvideoDetailbyid/:id', async (req, res) => {
    try {
        let data = await VideoUpload.findAll({
            where:
                { id: req.params.id }
        })
        if (data.length > 0) {
            res.json({
                msg: "Detail found Success",
                data: data
            })
        }
        else {
            res.json({
                msg: 'Data Not Found'
            })
        }

    }
    catch(err) {
        res.json({
            msg: 'Invalid Request',
            err:err
        })
    }

})



router.put('/updatevideodetail', async (req, res) => {
    console.log(req.body)
    try {
      //  const contenttype = req.body.contentType.split(',')

        const data = {
            // id: req.body.id,
            title: req.body.title,
            category_id: req.body.category,
            subcategory_id: req.body.subcategory,
            // contenttype: contenttype,
            desc: req.body.desc,
            user_id:req.body.user_id    
        }
        console.log(data)
        let result = await VideoUpload.update(
            {
                title: data.title, category_id: data.category_id, subcategory_id: data.subcategory_id,desc:data.desc
                // contenttype_id: data.contenttype_id
            },
             { where: { id: req.body.video_id } }
        )
            res.json({
                msg: "updated contenttyped",
                data: data
            })
    }
    catch (err){
        console.log(err)
        res.json({
            msg: `Error +${err}`
        })
    }

})
// delet content type by video and user id

router.post('/deletecontentypebyvideo_id/:id', async (req, res) => {
    try {
       // console.log(req.body)
        let data = await ContentTypedb.destroy(
            {
                where: {
                     video_id:req.params.id
                    // $and: [{
                    //     video_id: req.body.video_id
                    // }]
                }
            }
        )
        // .then(result=>{
        //     console.log(result)
        //     res.json({
        //         msg:"sucess delete"
        //     })
        // })
        // console.0log(data)
       
        if (data >0 ) {
            res.json({
                msg: 'contenttype  deleted'
            })
        }
        else {
            res.json({
                msg: "delete not success ",
                data: data
            })
        }

    }
    catch(err) {
        console.log(err)
        res.json({
            msg: `Error+ ${err}`
        })
    }

})
/// create contenttype by videoid and user_id

router.post('/createContentTypebyvideoanduserid', async (req, res) => {
    try {
        console.log (req.body)
        const contenttype = req.body.contentType.split(',')

        console.log(req.body)
        const contentdetail = []
            contenttype.forEach((item, index) => {
                contentdetail[index] = {
                    video_id:req.body.video_id,
                    contenttype_id: item,
                    //   category_id:req.body.category_id,
                    user_id: req.body.user_id,
                  //  video_id:req.body.video_id,
                    category_id: req.body.category,
                    //   subcategory_id:req.body.subcategory_id,
                    subcategory_id: req.body.subcategory,
                    //   contenttype_id:item,
                }
            })
            console.log(contentdetail)
            let content = await ContentTypedb.bulkCreate(contentdetail)
            console.log(content)

            res.json({
                msg: "create contenttyped",
                // data: data
            })
        // .then(result=>{
        //     console.log(result)
        //     res.json({
        //         msg:"sucess delete"
        //     })
        // })
        // console.0log(data)
       


    }
    catch(err) {
        console.log(err)

        res.json({
            msg: 'Error'
        })
    }

})


router.post('/deletemoviebyId/:id', async (req, res) => {
    try {
        let data = await VideoUpload.destroy(
            {
                where: { id: req.params.id }

            }
        )
        if (data > 1) {
            res.json({
                msg: 'movie not deleted'
            })
        }
        else {
            res.json({
                msg: "delete movie",
                data: data
            })
        }

    }
    catch(err) {
        res.json({
            msg: 'Error'
        })
    }

})
router.post('/getUploadVideoList', async (req, res) => {
    console.log(req.body)
    try {
        const category_id = req.body.category
        let data = await VideoUpload.findAll(
            {
                where: { category_id: category_id }

            }
        )
        if (data.length > 0) {
            // const unique = [...new Map(data.map(item => [item[category_id], item])).values()]

            //  const   uniquedataSet=new Set(data)
            //  const    unique=Array.from(uniquedataSet).map(JSON.parse)
            res.json({
                msg: 'Get Video List Success',
                data: data
                // data.filter((v,i,a)=>a.findIndex(t.category_id== v.category_id))==i
            })
        }
        else {
            res.json({
                msg: "Video List Empty",
                // data: data
            })
        }

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Error'
        })
    }

})
router.post('/getUploadVideoListBySubCategory', async (req, res) => {
    console.log(req.body)
    try {
        const subcategory_id = req.body.subcategory
        let data = await VideoUpload.findAll(
            {
                where: { subcategory_id: subcategory_id }

            }
        )
        if (data.length > 0) {
            let ids = data.map(o => o.subcategory_id)
            let filtered = data.filter(({ subcategory_id }, index) => !ids.includes(subcategory_id, index + 1))
            res.json({
                msg: 'Get SubCategory Video List Success',
                data: data
            })
        }
        else {
            res.json({
                msg: "SubCategory Video List Empty",
                // data: data
            })
        }

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Error'
        })
    }

})

router.post('/getmovieListbysubcat', async (req, res) => {
    console.log(req.body)
    try {
        const subcategory_id = req.body.subcategory
        const category_id = req.body.category
        let data = await VideoUpload.findAll(
            {
                where: {
                    category_id: category_id,
                    $and: [{
                        subcategory_id: subcategory_id
                    }]
                }

            }
        )
        if (data.length > 0) {
            // let ids = data.map(o => o.subcategory_id)
            // let filtered = data.filter(({subcategory_id}, index) => !ids.includes(subcategory_id, index + 1))
            res.json({
                msg: 'Get SubCategory Video List Success',
                data: data
            })
        }
        else {
            res.json({
                msg: "SubCategory Video List Empty",
                // data: data
            })
        }

    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Error'
        })
    }

})

// find category list ...
// router.get('/getCategoryList', async (req, res) => {
//     try{
//         let data = await Category.findAll()
//         if(data.length>0){
//             res.json({
//                 msg:'list find success',
//                 data:data
//             })
//         }
//         else{
//             res.json({
//                 msg:'list empty',

//             })
//         }
//     }
//     catch(err) {
//         res.json({
//             msg:'something error'
//         })
//     }
// })
// find subcategorylist by category id
router.post('/getsubCategoryListbbycatid/:id', async (req, res) => {
    try{
        let data = await SubCategory.findAll({
            where:{
                category_name:req.params.id
            }
        })
        if(data.length>0){
            res.json({
                msg:'subcategory list  find success',
                data:data
            })
        }
        else{
            res.json({
                msg:'list empty',

            })
        }
    }
    catch(err) {
        res.json({
            msg:'something error'
        })
    }
})
// find contenttypelistby categoryid and subcategoryid
router.post('/getcontenttypeListbbycat&subcatid', async (req, res) => {
    try{
        const catname=req.body.category_name
        const subcatid=req.body.subcategory_name
        let data = await ContentType.findAll({
            where: {
                category_name: catname,
                subcategory_name: subcatid


            }
        })
        if(data.length>0){
            res.json({
                msg:'subcategory list  find success',
                data:data
            })
        }
        else{
            res.json({
                msg:'list empty',

            })
        }
    }
    catch(err){
        console.log(err)
        res.json({
            msg:'something error'
        })
    }
})

// get image file  from video id
router.post('/getvideoimagefile', async (req, res) => {
    try{
        // var img = fs.readFile('./data/thambanaliImage/image_.jpeg', function (err, data) {
        //     var contentType = 'image/png';
        //     var base64 = Buffer.from(data).toString('base64');
        //     base64='data:image/png;base64,'+base64;
        //     res.send(base64);
        // }); 
        var img = fs.readFile('./data/thambanaliImage/image_.jpeg', function (err, data) {
            var contentType = 'image/png';
            var base64 = Buffer.from(data).toString('base64');
            base64='data:image/jpeg;base64,'+base64;
            res.send(base64);
        }); 
        console.log(img)
        // if(data.length>0){
        //     res.json({
        //         msg:'subcategory list  find success',
        //         data:data
        //     })
        // }
        // else{
        //     res.json({
        //         msg:'list empty',

        //     })
        // }
    }
    catch(err) {
        res.json({
            msg:'something error'
        })
    }
})



module.exports = router;