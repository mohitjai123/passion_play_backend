const express = require("express");
const bodyParser = require("body-parser");
var mysql = require('mysql2');
var path = require('path');
require('./config/database')
var fileUpload = require('express-fileupload');
var cors = require('cors')
var errorHandler = require('./middleware/error');
const fs = require('fs')
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// parse requests of content-type: application/json
app.use(bodyParser.json());

// parse requests of content-type: application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));

global.__base = __dirname + "/"

// simple route
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');
app.use(express.static('public'));
// app.use(function (req, res, next) {
//   res.setHeader('Access-Control-Allow-Origin','http://localhost:3000');
//   res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD, POST, OPTIONS, PUT, PATCH, DELETE');
//   res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
//   res.header('Access-Control-Allow-Credentials', false);
//   next();
// });
// app.use(function(req, res, next) {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
//   res.header('Access-Control-Allow-Methods', 'GET,HEAD, POST, OPTIONS, PUT, PATCH, DELETE');
//   res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
//   res.header('Access-Control-Allow-Credentials', true);
//   next();
// })

app.use(function(req, res, next) {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3001');
  res.header('Access-Control-Allow-Methods', 'GET,HEAD, POST, OPTIONS, PUT, PATCH, DELETE');
  res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
  res.header('Access-Control-Allow-Credentials', true);
  next();
})

const corsOpts = {
  origin: 'http://localhost:3001',
  "Access-Control-Allow-Credentials":true,

  methods: [
    'GET',
    'POST'
  ],

  allowedHeaders: [
    'Content-Type',
  ],
};
app.use(cors())
// app.use(function(req, res, next) {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
//   res.header('Access-Control-Allow-Methods', 'GET,HEAD, POST, OPTIONS, PUT, PATCH, DELETE');
//   res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
//   res.header('Access-Control-Allow-Credentials', true);
//   next();
// })
// app.use('http://localhost:3000', function (req, res) {
//   res.header("Access-Control-Allow-Origin", "http://localhost:3000/");
// res.header("Access-Control-Allow-Headers", "Content-Type,Content-Length, Authorization, Accept,X-Requested-With");
// res.header("Access-Control-Allow-Methods", "PUT,POST,GET,DELETE,OPTIONS");
// res.setHeader('Access-Control-Allow-Credentials', true);
// res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
// });


app.use(express.static('public'));
app.use(fileUpload(
  {
    useTempFiles : true,
    tempFileDir : path.join(__dirname,'/tmp/'),
}
));
var index = require('./routes/index');
var SignupRouter = require('./routes/signUpUser');
var UploadVideoRouter = require('./routes/uploadVideo');
var VideoStreamRouter = require('./routes/streamVideo');
var AdminRoutes = require('./routes/adminroutes');
var UploadVideoListRouter = require('./routes/UploadVideoGetList')
var SendEmailRouter = require('./routes/sendEmail');
var VideoCategory = require('./routes/VideoCategory');
var VideoSubCategory = require('./routes/videoSubCategory');
var VideoSubCategoryContentTypeRouter = require('./routes/sucategoryContentType');
var MovieRouter = require('./routes/movie');
var ShowRouter= require('./routes/show');
var ShortFilmsRouter= require('./routes/shortFilms')
var AuthRouter= require('./routes/middleware/auth');
var StudentCornerRouter = require('./routes/studentCorner');
var MovieBannerList = require('./routes/movieBanner');
var ShortFilmsBannerListRouter= require('./routes/shortFilmsBanner');
var TalentHuntBannerListRouter = require('./routes/talenthuntBannerList');
var StudentCornerBannerListRouter = require('./routes/studentCornerBanner');
var HomeBannerRoutes = require('./routes/HomePageBanner');
var ShowBannerRoutes = require('./routes/showBanner');
var LatestRelaseRouter = require('./routes/latestRelase');
var SubscriptionRouter = require('./routes/SubscriptionPlan');
var mambershipUserRouter = require('./routes/membershipUser');
var musicListRouter = require('./routes/musicList');
var CreatePlayList = require('./routes/playlist');
var ShowTypeListHomeCrousel = require('./routes/Show_type_homeCrousel');
var AllVideoSearchRouter = require('./routes/allVideoSearchroutes');
var WishListRouter = require('./routes/wishlistroute');
var HomePagevideoTypeConfigRouter = require('./routes/HomePage_Video_type_crousel');
var UserCommentRouter = require('./routes/commentRoutes');
var UserVideoLikeRouter = require('./routes/userVideoLikeRoute');
var CategoryVideoListRoute = require('./routes/categoryVideoList');
var AdvertiseRoute = require('./routes/Advertise/AdvertiseRoute');
var SendMoneyRequestRoute = require('./routes/SendMoneyRequest/SendMoneyRequestroutes');
var reportContent = require('./routes/reportContent');

var FindvideoDetailRouter = require('./controllers/FindVideo/findVideoRouter')

// new Routes
var CreateUserRoute = require('./controllers/userCreate/createUserRoute');
var PaymentgetwayOrder = require('./controllers/Paymentgetway/PaymentgetwayRoutes');
var FundTransferFromWallet= require('./controllers/WalletTransferController/route');

var DeleteRoute = require('./controllers/DeleteAccount/deleteRoute')

app.use('/',index)
app.use('/api',SignupRouter)
app.use('/api',UploadVideoRouter)
app.use('/api',VideoStreamRouter)
// app.use('/api',AdminRoutes)
app.use('/api',UploadVideoListRouter)
app.use('/api',SendEmailRouter)
app.use('/api',VideoCategory)
app.use('/api',VideoSubCategory)
app.use('/api',VideoSubCategoryContentTypeRouter);
app.use('/api',MovieRouter);
app.use('/api',ShowRouter);
app.use('/api',ShortFilmsRouter);
app.use('/api',AuthRouter);
app.use('/api',StudentCornerRouter);
app.use('/api',MovieBannerList);
app.use('/api',ShortFilmsBannerListRouter);
app.use('/api',TalentHuntBannerListRouter);
app.use('/api',StudentCornerBannerListRouter);
app.use('/api',HomeBannerRoutes);
app.use('/api',ShowBannerRoutes);
app.use('/api',LatestRelaseRouter);
app.use('/api',SubscriptionRouter)
app.use('/api',mambershipUserRouter);
app.use('/api',musicListRouter);
app.use('/api',CreatePlayList);
app.use('/api',ShowTypeListHomeCrousel);
app.use('/api',AllVideoSearchRouter);
app.use('/api',WishListRouter);
app.use('/api',HomePagevideoTypeConfigRouter);
app.use('/api',UserCommentRouter);
app.use('/api',UserVideoLikeRouter);
app.use('/api',CategoryVideoListRoute);
app.use('/api',AdvertiseRoute);
app.use('/api',SendMoneyRequestRoute);
app.use('/api',FindvideoDetailRouter);





// new Routes
app.use('/api',CreateUserRoute);
app.use('/api',PaymentgetwayOrder);
app.use('/api',FundTransferFromWallet);
app.use('/api',reportContent);
app.use('/api',DeleteRoute);


app.use(errorHandler);

// app.get("/", (req, res) => {
//   res.json({ message: "Welcome to bezkoder application." });
// });
// var con = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "Test@12345"
//   });
  
//   con.connect(function(err) {
//     if (err) throw err;
//     console.log("Connected!");
//   });

// set port, listen for requests
 const port = 7001;
 

app.listen(port, "0.0.0.0", ()=>{
  console.log(`server is running at ${port}`)
})
// app.listen(port, "0.0.0.0", ()=>{
//   console.log(`server is running at ${port}`)
// })
// app.listen(8080, () => {
//   console.log("Server is running on port 8080.");
// });
// DB_HOST=localhost 
// DB_USER=root
// DB_PWD=test123
// DB_NAME=kidzjoy_kidsflixx