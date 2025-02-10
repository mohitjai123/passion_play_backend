const jwt = require('njwt')
var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/createtoken', function(req, res, next) {
    const claims = { iss: 'fun-with-jwts', sub: 'AzureDiamond' }
  const token = jwt.create(claims, 'top-secret-phrase')
//   token.setExpiration(new Date().getTime() + 60*1000)
console.log(token)
  res.send(token.compact())
});

module.exports = router;

