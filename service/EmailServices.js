const path = require('path');
const nodemailer = require("nodemailer");
const smtpTransport = require('nodemailer-smtp-transport');
var hbs = require('nodemailer-express-handlebars');

var EmailServices = {
   
    sendEmail: function () {
        return new Promise(function (resolve, reject) {
            let transporter = nodemailer.createTransport(smtpTransport({
                //    service:"gmail",
                host: "giowm1055.siteground.biz",
                //  host:"smtp.gmail.com",587 for server
                port: 587,
                debug: true,
                secure: false, // true for 465, false for other ports
                auth: {
                    // user:'rajukumar1995singh@gmail.com',
                    user: 'noreply@kidzjoy.org', // generated ethereal user
                    pass: '32I$@?$#j1w@', // generated ethereal password
                    //    pass:""
                }
                ,
                tls: {
                    // do not fail on invalid certs
                    rejectUnauthorized: true
                }
            }));
            const handlebarOptions = {
                viewEngine: {
                    extName: ".handlebars",
                    partialsDir: path.resolve('././views'),
                    defaultLayout: false,
                },
                viewPath: path.resolve('././views'),
                extName: ".handlebars"

            }
            transporter.use('compile', hbs(handlebarOptions))
            // transporter.use('compile',hbs({
            //     viewEngine:'express-handlebars',
            //     viewPath:'views/'
            // }));
            const message = {
                from: 'noreply@kidzjoy.org', // sender address
                to: "content@kidzjoy.org", // list of receivers
                subject: "Kidzjoy Notification", // Subject line
                // text: "Hello world?", // plain text body
                // text: otp, // html body,
                template: 'adminmail',
                context: {
                    text: `There's a new submission in Talent Hunt category.
                   Please take the required action.`
                }
            };
            transporter.sendMail(message, function (error, info) {
                if (error) {
                    reject({success:false,err:error})
                }
                else {
                    resolve({success:true,result:info.response})
                }
            })
        })
    }
}
module.exports = EmailServices