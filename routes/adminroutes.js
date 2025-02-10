// const Users = require('../model/users');
// // const Category = require('../model/videocategory')
// const express = require('express');
// const router = express.Router();
// var db=require('../config/database')
// const Category = db.categories;
// const SubCategory = db.subcategory;
// const ContentType=db.contenttype;

// router.post('/createcategory', async (req, res) => {
//     try {
//         console.log (req.body)

//             const data={
//                 category_name:req.body.category_name,
//                 description:req.body.description,
//                 status:req.body.status
//             }
//             let content = await Category.create({
//                 category_name:data.category_name,description:data.description,status:data.status
//             })
//             console.log(content)

//             res.json({
//                 msg: "create category",
//                 // data: data
//             })
//     }
//     catch(err) {
//         console.log(err)

//         res.json({
//             msg: 'Error'
//         })
//     }

// })

// router.post('/createsubcategory', async (req, res) => {
//     try {
//         console.log (req.body)

//             const data={
//                 category_id:req.body.category_id,
//                 category_name:req.body.category_name,
//                 subcategory_name:req.body.subcategory_name,
//                 description:req.body.description,
//                 status:req.body.status
//             }
//             let content = await SubCategory.create({category_id:data.category_id,subcategory_name:data.subcategory_name,
//                 category_name:data.category_name,description:data.description,status:data.status
//             })
//             console.log(content)

//             res.json({
//                 msg: "create subcategory",
//                 // data: data
//             })
//     }
//     catch(err) {
//         console.log(err)

//         res.json({
//             msg: 'Error'
//         })
//     }

// })

// router.post('/contenttype', async (req, res) => {
//     try {
//         console.log (req.body)

//             const data={
//                 category_id:req.body.category_id,
//                 category_name:req.body.category_name,
//                 subcategory_id:req.body.subcategory_id,
//                 subcategory_name:req.body.subcategory_name,  
//                 contenttype_name:req.body.contenttype_name,
//                 description:req.body.description,
//                 status:req.body.status
//             }
//             let content = await ContentType.create({category_id:data.category_id,subcategory_id:data.subcategory_id,subcategory_name:data.subcategory_name,
//                 contenttype_name:data.contenttype_name,
//                 category_name:data.category_name,description:data.description,status:data.status
//             })
//             console.log(content)

//             res.json({
//                 msg: "create CONTENTTYPE",
//                 // data: data
//             })
//     }
//     catch(err) {
//         console.log(err)

//         res.json({
//             msg: 'Error'
//         })
//     }

// })

// module.exports = router;