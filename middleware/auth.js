const jwt = require("jsonwebtoken");
var ErrorResponse = require('../utils/errorResponse');
var db = require("../config/database");
const User = db.customer;

exports.protect = async (req, res, next) => {
    console.log(req.headers.authorization)
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(" ")[1]
    }
    if (!token) {
        return next(new ErrorResponse('Not authorized to access this route', 401))
    }
    try {
        const decoded = jwt.verify(token, process.env.SECRET)
            const user = await User.findOne({id:decoded.idUser})
            if (!user) {
                console.log(user)
                return next(new ErrorResponse('No User Found with this id', 404))
            }
            else {
                console.log(user)
                req.user = user
                next()
            }

    }
    catch (err) {
        return next(new ErrorResponse('Not authorized to access this routes', 401))
    }
}