const jwt = require('njwt');

module.exports=(req,res,next)=>{
    var token=req.body.token;
    jwt.verify(token, 'top-secret-phrase', (err, verifiedJwt) => {
      if(err){
        res.send({
          msg:'token Not Valid'
        })
      }else{
      //  res.send(verifiedJwt)
        next()

      }
    })

}

