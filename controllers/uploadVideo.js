var db=require('../config/database')
var mysql = require('mysql2');

const User = db.customers;
var bcrypt = require('bcryptjs');
const saltRounds = 10;

var uploadVideo= async(req,res)=>{
    try{
        bcrypt.hash(req.body.password, saltRounds, async(err, hash) => {
            if(err){
                console.log(err)
            }
            else{
                console.log(hash)
                let data=await User.create({
                    name:req.body.name,
                    email:req.body.email,
                    password:hash
                })
                await data.save();
                
                res.status(200).json({
                    msg:'User Account Create'
                })
            }
        })
    }
    catch (err) {
        console.log(err);
        res.status(400).send({ err });
      }
}