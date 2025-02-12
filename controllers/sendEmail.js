const path = require('path');
const nodemailer = require("nodemailer");
const { generate } = require("shortid");
const shortid = require('shortid');
var db = require('../config/database')
var randomize = require('randomatic');
var axios = require('axios');
const smtpTransport = require('nodemailer-smtp-transport');
const EmailOtp = db.emailotp;
const Customer = db.customer;
const con = require('../config/db_config');
var hbs = require('nodemailer-express-handlebars');
var ErrorResponse = require('../utils/errorResponse');


var sendEmail = async (req, res) => {
    try {
       
        const otp = randomize('0000')
        const mobileno = req.body.mobileno;
        const promocode = req.body.promocode;
        const usertype = req.body.usertype;
        const usertypepropertyid = req.body.usertypepropertyid;
        var promocodeusertypeid;
        if (usertypepropertyid === "1" || usertypepropertyid === '2') {
            promocodeusertypeid = '2'
        }
        else if (usertypepropertyid === '3') {
            promocodeusertypeid = '4'
        }
        else if (usertypepropertyid === '4') {
            promocodeusertypeid = '2'
        }
        if (mobileno && req.body.email && otp && usertype && usertypepropertyid) {
            const emailExists = await Customer.findOne({ where: { email: req.body.email } });
            if (emailExists) {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {
                    res.status(400).json({
                        success: false,
                        msg: 'Email and Mobile already matched!',

                    })
                }
                else {
                    res.status(400).json({
                        success: false,
                        msg: 'Email already matched!'
                    })
                }
            }
            else {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {
                    res.status(400).json({
                        success: false,
                        msg: 'Mobile already matched!',
                    })
                }
                else {
                    if (promocode != null) {
                        console.log(promocodeusertypeid)
                        const findpromodecodedetail = await Customer.findOne({ where: { promoter_code: promocode, type_property_id: promocodeusertypeid } })
                        console.log(findpromodecodedetail)
                        if (findpromodecodedetail) {
                            console.log(findpromodecodedetail)

                            // Create a transporter object
                                const transporter = nodemailer.createTransport({
                                    host: 'smtp.gmail.com',
                                    port: 587,
                                    secure: false, // true for 465, false for other ports
                                    auth: {
                                    user: 'bhanudaksh140396@gmail.com', // replace with your Mailtrap username
                                    pass: 'tjzxophalqmeqdqc', // replace with your Mailtrap password
                                    }
                                });
                                
                                // Configure the mailOptions object
                                const mailOptions = {
                                    from: 'bhanudaksh140396@gmail.com',
                                    to: req.body.email,
                                    subject: 'Signup Verification',
                                    html: `<!DOCTYPE html>
                                            <html lang="en">
                                            <head>
                                                <!-- Required meta tags -->
                                                <meta charset="utf-8">
                                                <meta name="viewport" content="width=device-width, initial-scale=1">
                                                <title>Account Verification</title>
                                            </head>
                                            <body style="background: #f7f7f7;">
                                                <table style="width: 600px; max-width: 100%; margin: 0 auto; background: #fff; padding: 20px;">
                                                    <tbody>
                                                        <tr>
                                                            <td style="text-align: center; width: 100%;">
                                                                <h4 style="text-align: left; font-size: 30px; margin: 10px 5%;">Dear User</h4>
                                                                <p style="color: #000; text-align: left; font-size: 20px; margin: 20px 5%;">
                                                                    Thank you for creating an account on Passion Play. Kindly use the following OTP for account verification:
                                                                </p>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="text-align: center; width: 100%;">
                                                                <p style="background: red; border-radius: 5px; text-align: center; font-size: 20px; color: #fff; font-weight: 700; margin-block-start: 0; margin-block-end: 0; padding: 10px; margin: 10px 5%;">${otp}</p>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td>
                                                                <p style="color: #000; text-align: left; font-size: 22px; margin: 20px 5%;">We're here to help if you need it. Visit the Help Centre for more info or contact us.&nbsp;<span><a href="#">Passion Play</a></span></p>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td>
                                                                <p style="color: #000; text-align: left; font-weight: 700; font-size: 18px; margin: 0px 5% 20px 5%; border-bottom: 2px solid #000; padding-bottom: 15px;">Passion Play team.</p>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </body>
                                            </html>`
                                    };
                                
                                // Send the email
                                transporter.sendMail(mailOptions, function(error, info){
                                    if (error) {
                                        res.status(400).send({
                                            success: false,
                                            email_msg: "otp send failed!",
                                            email_error: error,
                                        })
                                       
                                    }
                                    else {
                                        EmailOtp.create({
                                            email: req.body.email,
                                            otp: otp
                                        });
                                        res.status(200).send({
                                            success: true,
                                            email_msg: 'sent msg',
                                            data: info.response
                                        })
                                       
                                    }
                                });


                            // let transporter = nodemailer.createTransport(smtpTransport({
                            //     //  service:"gmail",
                            //     // host: "giowm1055.siteground.biz",
                            //     host:"smtp.gmail.com",
                            //     port: 587,
                            //     debug: true,
                            //     secure: false, // true for 465, false for other ports
                            //     auth: {
                            //         // user:'rajukumar1995singh@gmail.com',
                            //         user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                            //         pass: 'tjzxophalqmeqdqc', // generated ethereal password
                            //         //    pass:""
                            //     }
                            //     ,
                            //     tls: {
                            //         // do not fail on invalid certs
                            //         rejectUnauthorized: true
                            //     }
                            // }));
                            // const handlebarOptions = {
                            //     viewEngine: {
                            //         extName: ".handlebars",
                            //         partialsDir: path.resolve('././views'),
                            //         defaultLayout: false,
                            //     },
                            //     viewPath: path.resolve('././views'),
                            //     extName: ".handlebars"
                            // }
                            // transporter.use('compile', hbs(handlebarOptions))
                           
                            // const message = {
                            //     from: 'bhanudaksh140396@gmail.com', // sender address
                            //     to: 'bhanudaksh@gmail.com', // list of receivers
                            //     subject: "Signup Verification", // Subject line
                                
                            //     template: 'mail',
                            //     context: {
                            //         otp: otp,
                            //         text: "Thank you for creating an account on Passion Play, Kindly use following OTP for account verification"
                            //     }
                            // };

                            

                            // transporter.sendMail(message, function (error, info) {
                            //     if (error) {
                            //         res.status(400).send({
                            //             success: false,
                            //             email_msg: "otp send failed!",
                            //             email_error: error,
                            //         })
                                   
                            //     }
                            //     else {
                            //         EmailOtp.create({
                            //             email: req.body.email,
                            //             otp: otp
                            //         });
                            //         res.status(200).send({
                            //             success: true,
                            //             email_msg: 'sent msg',
                            //             data: info.response
                            //         })
                                   
                            //     }
                            // })

                        }
                        else {
                            res.status(400).json({
                                success: false,
                                msg: 'PromoCode Invalid',
                            })
                        }
                    }
                    else {
                        let transporter = nodemailer.createTransport(smtpTransport({
                             service:"gmail",
                            // host: "giowm1055.siteground.biz",
                            // host:"smtpout.secureserver.net",//587 for server
                            port: 587,
                            debug: true,
                            secure: false, // true for 465, false for other ports
                            auth: {
                                // user:'rajukumar1995singh@gmail.com',
                                user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                                pass: 'tjzxophalqmeqdqc', // generated ethereal password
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
                            from: 'bhanudaksh140396@gmail.com', // sender address
                            to: req.body.email, // list of receivers
                            subject: "Signup Verification", // Subject line
                            // text: "Hello world?", // plain text body
                            // text: otp, // html body,
                            template: 'mail',
                            context: {
                                otp: otp,
                                text: "Thank you for creating an account on Passion Play, Kindly use following OTP for account verification"
                            }
                        };

                        // transporter.verify(function (error, success) {
                        //     if (error) {
                        //       console.log(error);
                        //     } else {
                        //       console.log("Server is ready to take our messages");
                        //     }
                        //   });

                        transporter.sendMail(message, function (error, info) {
                            if (error) {
                                res.status(400).send({
                                    success: false,
                                    email_msg: "otp send failed!",
                                    email_error: error,
                                })
                                // let data = EmailOtp.create({
                                //     email: req.body.email,
                                //     otp: otp
                                // })
                                //     .then(result => {
                                //         axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on Passion Play Platform. Please do not share the OTP with anyone. www.Passion Play.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                //             .then(response => {
                                //                 if (response.data.ErrorMessage === 'Success') {
                                //                     res.status(200).send({
                                //                         success: true,
                                //                         email_msg: "otp send failed!",
                                //                         mobile_otp: 'otp send success',
                                //                         email_error: error,
                                //                     })
                                //                 }
                                //                 else {
                                //                     res.status(400).send({
                                //                         success: false,
                                //                         email_msg: "otp send failed!",
                                //                         mobile_otp: 'otp send failed!',
                                //                         email_error: error,
                                //                         mbile_error: response.data
                                //                     })
                                //                 }

                                //             })                       
                                //     })

                            }
                            else {
                                EmailOtp.create({
                                    email: req.body.email,
                                    otp: otp
                                });
                                res.status(200).send({
                                    success: true,
                                    email_msg: 'sent msg',
                                    data: info.response
                                })
                                // let data = EmailOtp.create({
                                //     email: req.body.email,
                                //     otp: otp
                                // })
                                //     .then(result => {
                                //         axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on Passion Play Platform. Please do not share the OTP with anyone. www.Passion Play.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                //             .then(response => {
                                //                 // console.log(response.data)
                                //                 if (response.data.ErrorMessage === 'Success') {
                                //                     res.status(200).send({
                                //                         success: true,
                                //                         email_msg: 'sent msg',
                                //                         mobile_otp: 'otp send success',
                                //                         data: info.response
                                //                     })
                                //                 }
                                //                 else {
                                //                     res.status(200).send({
                                //                         success: true,
                                //                         email_msg: 'sent msg',
                                //                         mobile_otp: 'otp send failed!',
                                //                         data: info.response
                                //                     })
                                //                 }
                                //             })
                                //     })
                            }
                        })
                    }
                }

            }
        }
        else {
            res.status(400).json({
                success: false,
                message: 'emptyFields',
                result: 'email or mobileno Field is Empty'
            })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).send({
            success: false,
            msg: 'Invalid Request',
            error: err
        })
    }

}
var sendEmailOld = async (req, res) => {
    try {
        console.log(req.body)
        const otp = randomize('0000')
        const mobileno = req.body.mobileno;
        const promocode = req.body.promocode;
        const usertype = req.body.usertype;
        const usertypepropertyid = req.body.usertypepropertyid;
        var promocodeusertypeid;
        if (usertypepropertyid === "1" || usertypepropertyid === '2') {
            promocodeusertypeid = '2'
        }
        else if (usertypepropertyid === '3') {
            promocodeusertypeid = '4'
        }
        else if (usertypepropertyid === '4') {
            promocodeusertypeid = '2'
        }
        if (mobileno && req.body.email && otp && usertype && usertypepropertyid) {

            const emailExists = await Customer.findOne({ where: { email: req.body.email } });
            if (emailExists) {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {

                    res.status(400).json({
                        success: false,
                        msg: 'Email and Mobile already matched!',

                    })
                }
                else {

                    res.status(400).json({
                        success: false,
                        msg: 'Email already matched!'
                    })
                }

            }
            else {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {

                    res.status(400).json({
                        success: false,
                        msg: 'Mobile already matched!',
                    })
                }
                else {
                    if (promocode != null) {
                        console.log(promocodeusertypeid)
                        const findpromodecodedetail = await Customer.findOne({ where: { promoter_code: promocode, type_property_id: promocodeusertypeid } })
                        console.log(findpromodecodedetail)
                        if (findpromodecodedetail) {
                            console.log(findpromodecodedetail)
                            let transporter = nodemailer.createTransport(smtpTransport({
                                    service:"gmail",
                                // host: "giowm1055.siteground.biz",
                                  host:"smtp.gmail.com",
                                port: 587,
                                debug: true,
                                secure: false, // true for 465, false for other ports
                                auth: {
                                    // user:'rajukumar1995singh@gmail.com',
                                    user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                                    pass: 'tjzxophalqmeqdqc', // generated ethereal password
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
                                to: req.body.email, // list of receivers
                                subject: "Signup Verification", // Subject line
                                // text: "Hello world?", // plain text body
                                // text: otp, // html body,
                                template: 'mail',
                                context: {
                                    otp: otp,
                                    text: "Thank you for creating an account on KIDZJOY, Kindly use following OTP for account verification"
                                }
                            };

                            // transporter.verify(function (error, success) {
                            //     if (error) {
                            //       console.log(error);
                            //     } else {
                            //       console.log("Server is ready to take our messages");
                            //     }
                            //   });

                            transporter.sendMail(message, function (error, info) {
                                if (error) {
                                    let data = EmailOtp.create({
                                        email: req.body.email,
                                        otp: otp
                                    })
                                        .then(result => {
                                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                                .then(response => {
                                                    if (response.data.ErrorMessage === 'Success') {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: "otp send failed!",
                                                            mobile_otp: 'otp send success',
                                                            email_error: error,
                                                        })
                                                    }
                                                    else {
                                                        res.status(400).send({
                                                            success: false,
                                                            email_msg: "otp send failed!",
                                                            mobile_otp: 'otp send failed!',
                                                            email_error: error,
                                                            mbile_error: response.data
                                                        })
                                                    }

                                                })
                                            // console.log(result)                       
                                        })
                                        .catch(err => {
                                            console.log(err)
                                        })

                                }
                                else {

                                    let data = EmailOtp.create({
                                        email: req.body.email,
                                        otp: otp
                                    })
                                        .then(result => {
                                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                                .then(response => {
                                                    // console.log(response.data)
                                                    if (response.data.ErrorMessage === 'Success') {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: 'sent msg',
                                                            mobile_otp: 'otp send success',
                                                            data: info.response
                                                        })
                                                    }
                                                    else {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: 'sent msg',
                                                            mobile_otp: 'otp send failed!',
                                                            data: info.response
                                                        })
                                                    }
                                                })
                                            // console.log(result)                       
                                        })
                                }
                            })

                        }
                        else {
                            res.status(400).json({
                                success: false,
                                msg: 'PromoCode Invalid',
                            })
                        }
                    }
                    else {

                        //     }

                        // }
                        let transporter = nodemailer.createTransport(smtpTransport({
                                service:"gmail",
                            // host: "giowm1055.siteground.biz",
                             host:"smtp.gmail.com",
                            port: 587,
                            debug: true,
                            secure: false, // true for 465, false for other ports
                            auth: {
                                // user:'rajukumar1995singh@gmail.com',
                                user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                                pass: 'tjzxophalqmeqdqc', // generated ethereal password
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
                            to: req.body.email, // list of receivers
                            subject: "Signup Verification", // Subject line
                            // text: "Hello world?", // plain text body
                            // text: otp, // html body,
                            template: 'mail',
                            context: {
                                otp: otp,
                                text: "Thank you for creating an account on KIDZJOY, Kindly use following OTP for account verification"
                            }
                        };

                        // transporter.verify(function (error, success) {
                        //     if (error) {
                        //       console.log(error);
                        //     } else {
                        //       console.log("Server is ready to take our messages");
                        //     }
                        //   });

                        transporter.sendMail(message, function (error, info) {
                            if (error) {
                                let data = EmailOtp.create({
                                    email: req.body.email,
                                    otp: otp
                                })
                                    .then(result => {
                                        axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                            .then(response => {
                                                if (response.data.ErrorMessage === 'Success') {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: "otp send failed!",
                                                        mobile_otp: 'otp send success',
                                                        email_error: error,
                                                    })
                                                }
                                                else {
                                                    res.status(400).send({
                                                        success: false,
                                                        email_msg: "otp send failed!",
                                                        mobile_otp: 'otp send failed!',
                                                        email_error: error,
                                                        mbile_error: response.data
                                                    })
                                                }

                                            })
                                        // console.log(result)                       
                                    })

                            }
                            else {

                                let data = EmailOtp.create({
                                    email: req.body.email,
                                    otp: otp
                                })
                                    .then(result => {
                                        axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                            .then(response => {
                                                // console.log(response.data)
                                                if (response.data.ErrorMessage === 'Success') {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: 'sent msg',
                                                        mobile_otp: 'otp send success',
                                                        data: info.response
                                                    })
                                                }
                                                else {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: 'sent msg',
                                                        mobile_otp: 'otp send failed!',
                                                        data: info.response
                                                    })
                                                }
                                            })
                                        // console.log(result)                       
                                    })
                            }
                        })
                    }
                }

            }
        }
        else {
            res.status(400).json({
                success: false,
                message: 'emptyFields',
                result: 'email or mobileno Field is Empty'
            })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).send({
            success: false,
            msg: 'Invalid Request',
            error: err
        })
    }

}
// send otp email for mobile app API

var sendEmailForMobileapp = async (req, res) => {
    try {
        console.log(req.body)
        const otp = randomize('0000')
        const mobileno = req.body.mobileno;
        const promocode = req.body.promocode;
        const usertype = req.body.usertype;
        const usertypepropertyid = req.body.usertypepropertyid;
        var promocodeusertypeid;
        if (usertypepropertyid === "1" || usertypepropertyid === '2') {
            promocodeusertypeid = '2'
        }
        else if (usertypepropertyid === '3') {
            promocodeusertypeid = '4'
        }
        else if (usertypepropertyid === '4') {
            promocodeusertypeid = '2'
        }
        if (mobileno && req.body.email && otp && usertype && usertypepropertyid) {

            const emailExists = await Customer.findOne({ where: { email: req.body.email } });
            if (emailExists) {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {

                    res.status(200).json({
                        success: true,
                        msg: 'Email and Mobile already matched!',
                    })
                }
                else {

                    res.status(200).json({
                        success: true,
                        msg: 'Email already matched!'
                    })
                }

            }
            else {
                const mobileExists = await Customer.findOne({ where: { mobileno: req.body.mobileno } });
                if (mobileExists) {
                    res.status(200).json({
                        success: true,
                        msg: 'Mobile already matched!',
                    })
                }
                else {
                    if (promocode != null) {
                        console.log(promocodeusertypeid)
                        const findpromodecodedetail = await Customer.findOne({ where: { promoter_code: promocode, type_property_id: promocodeusertypeid } })
                        console.log(findpromodecodedetail)
                        if (findpromodecodedetail) {
                            console.log(findpromodecodedetail)
                            let transporter = nodemailer.createTransport(smtpTransport({
                                   service:"gmail",
                                // host: "giowm1055.siteground.biz",
                                  host:"smtp.gmail.com",
                                port: 587,
                                debug: true,
                                secure: false, // true for 465, false for other ports
                                auth: {
                                    // user:'rajukumar1995singh@gmail.com',
                                    user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                                    pass: 'tjzxophalqmeqdqc', // generated ethereal password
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
                                to: req.body.email, // list of receivers
                                subject: "Signup Verification", // Subject line
                                // text: "Hello world?", // plain text body
                                // text: otp, // html body,
                                template: 'mail',
                                context: {
                                    otp: otp,
                                    text: "Thank you for creating an account on KIDZJOY, Kindly use following OTP for account verification"
                                }
                            };

                            // transporter.verify(function (error, success) {
                            //     if (error) {
                            //       console.log(error);
                            //     } else {
                            //       console.log("Server is ready to take our messages");
                            //     }
                            //   });

                            transporter.sendMail(message, function (error, info) {
                                if (error) {
                                    let data = EmailOtp.create({
                                        email: req.body.email,
                                        otp: otp
                                    })
                                        .then(result => {
                                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                                .then(response => {
                                                    if (response.data.ErrorMessage === 'Success') {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: "otp send failed!",
                                                            mobile_otp: 'otp send success',
                                                            email_error: error,
                                                        })
                                                    }
                                                    else {
                                                        res.status(400).send({
                                                            success: false,
                                                            email_msg: "otp send failed!",
                                                            mobile_otp: 'otp send failed!',
                                                            email_error: error,
                                                            mbile_error: response.data
                                                        })
                                                    }

                                                })
                                            // console.log(result)                       
                                        })
                                        .catch(err => {
                                            console.log(err)
                                        })

                                }
                                else {

                                    let data = EmailOtp.create({
                                        email: req.body.email,
                                        otp: otp
                                    })
                                        .then(result => {
                                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                                .then(response => {
                                                    // console.log(response.data)
                                                    if (response.data.ErrorMessage === 'Success') {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: 'sent msg',
                                                            mobile_otp: 'otp send success',
                                                            data: info.response
                                                        })
                                                    }
                                                    else {
                                                        res.status(200).send({
                                                            success: true,
                                                            email_msg: 'sent msg',
                                                            mobile_otp: 'otp send failed!',
                                                            data: info.response
                                                        })
                                                    }
                                                })
                                            // console.log(result)                       
                                        })
                                }
                            })

                        }
                        else {
                            res.status(400).json({
                                success: false,
                                msg: 'PromoCode Invalid',
                            })
                        }
                    }
                    else {

                        //     }

                        // }
                        let transporter = nodemailer.createTransport(smtpTransport({
                               service:"gmail",
                            // host: "giowm1055.siteground.biz",
                              host:"smtp.gmail.com",
                            port: 587,
                            debug: true,
                            secure: false, // true for 465, false for other ports
                            auth: {
                                // user:'rajukumar1995singh@gmail.com',
                                user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                                pass: 'tjzxophalqmeqdqc', // generated ethereal password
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
                            to: req.body.email, // list of receivers
                            subject: "Signup Verification", // Subject line
                            // text: "Hello world?", // plain text body
                            // text: otp, // html body,
                            template: 'mail',
                            context: {
                                otp: otp,
                                text: "Thank you for creating an account on KIDZJOY, Kindly use following OTP for account verification"
                            }
                        };

                        // transporter.verify(function (error, success) {
                        //     if (error) {
                        //       console.log(error);
                        //     } else {
                        //       console.log("Server is ready to take our messages");
                        //     }
                        //   });

                        transporter.sendMail(message, function (error, info) {
                            if (error) {
                                let data = EmailOtp.create({
                                    email: req.body.email,
                                    otp: otp
                                })
                                    .then(result => {
                                        axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                            .then(response => {
                                                if (response.data.ErrorMessage === 'Success') {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: "otp send failed!",
                                                        mobile_otp: 'otp send success',
                                                        email_error: error,
                                                    })
                                                }
                                                else {
                                                    res.status(400).send({
                                                        success: false,
                                                        email_msg: "otp send failed!",
                                                        mobile_otp: 'otp send failed!',
                                                        email_error: error,
                                                        mbile_error: response.data
                                                    })
                                                }

                                            })
                                        // console.log(result)                       
                                    })

                            }
                            else {

                                let data = EmailOtp.create({
                                    email: req.body.email,
                                    otp: otp
                                })
                                    .then(result => {
                                        axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                            .then(response => {
                                                // console.log(response.data)
                                                if (response.data.ErrorMessage === 'Success') {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: 'sent msg',
                                                        mobile_otp: 'otp send success',
                                                        data: info.response
                                                    })
                                                }
                                                else {
                                                    res.status(200).send({
                                                        success: true,
                                                        email_msg: 'sent msg',
                                                        mobile_otp: 'otp send failed!',
                                                        data: info.response
                                                    })
                                                }
                                            })
                                        // console.log(result)                       
                                    })
                            }
                        })
                    }
                }

            }
        }
        else {
            res.status(400).json({
                success: false,
                message: 'emptyFields',
                result: 'email or mobileno Field is Empty'
            })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).send({
            success: false,
            msg: 'Invalid Request',
            error: err
        })
    }

}
var sendForgetPasswordsendemail = async (req, res) => {
    try {
        const otp = randomize('0000')
        const mobileno = req.body.mobileno;
        if (mobileno && req.body.email && otp) {

            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                user: 'bhanudaksh140396@gmail.com', // replace with your Mailtrap username
                pass: 'tjzxophalqmeqdqc', // replace with your Mailtrap password
                }
            });
            
            // Configure the mailOptions object
            const mailOptions = {
                from: 'bhanudaksh140396@gmail.com',
                to: req.body.email,
                subject: 'Signup Verification',
                html: `<!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <!-- Required meta tags -->
                            <meta charset="utf-8">
                            <meta name="viewport" content="width=device-width, initial-scale=1">
                            <title>Account Verification</title>
                        </head>
                        <body style="background: #f7f7f7;">
                            <table style="width: 600px; max-width: 100%; margin: 0 auto; background: #fff; padding: 20px;">
                                <tbody>
                                    <tr>
                                        <td style="text-align: center; width: 100%;">
                                            <h4 style="text-align: left; font-size: 30px; margin: 10px 5%;">Dear User</h4>
                                            <p style="color: #000; text-align: left; font-size: 20px; margin: 20px 5%;">
                                                Let's reset your password, your OTP is
                                            </p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td style="text-align: center; width: 100%;">
                                            <p style="background: red; border-radius: 5px; text-align: center; font-size: 20px; color: #fff; font-weight: 700; margin-block-start: 0; margin-block-end: 0; padding: 10px; margin: 10px 5%;">${otp}</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <p style="color: #000; text-align: left; font-size: 22px; margin: 20px 5%;">We're here to help if you need it. Visit the Help Centre for more info or contact us.&nbsp;<span><a href="#">Passion Play</a></span></p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <p style="color: #000; text-align: left; font-weight: 700; font-size: 18px; margin: 0px 5% 20px 5%; border-bottom: 2px solid #000; padding-bottom: 15px;">Passion Play team.</p>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </body>
                        </html>`
                };
            
            // Send the email
            transporter.sendMail(mailOptions, function(error, info){
                if (error) {
                    res.status(400).send({
                        success: false,
                        email_msg: "otp send failed!",
                        email_error: error,
                    })
                   
                }
                else {
                    EmailOtp.create({
                        email: req.body.email,
                        otp: otp
                    });
                    res.status(200).send({
                        success: true,
                        email_msg: 'sent msg',
                        data: info.response
                    })
                   
                }
            });
            // let transporter = nodemailer.createTransport(smtpTransport({
            //     service:"gmail",
            //     // host: "giowm1055.siteground.biz",
            //     host:"smtp.gmail.com",
            //     port: 587,
            //     debug: true,
            //     secure: false, // true for 465, false for other ports
            //     auth: {
            //         // user:'rajukumar1995singh@gmail.com',
            //         user: 'bhanudaksh140396@gmail.com', // generated ethereal user
            //         pass: 'tjzxophalqmeqdqc', // generated ethereal password
            //         //    pass:""
            //     }
            //     ,
            //     tls: {
            //         // do not fail on invalid certs
            //         rejectUnauthorized: true
            //     }
            // }));
            // const handlebarOptions = {
            //     viewEngine: {
            //         extName: ".handlebars",
            //         partialsDir: path.resolve('././views'),
            //         defaultLayout: false,
            //     },
            //     viewPath: path.resolve('././views'),
            //     extName: ".handlebars"

            // }
            // transporter.use('compile', hbs(handlebarOptions))
            // // transporter.use('compile',hbs({
            // //     viewEngine:'express-handlebars',
            // //     viewPath:'views/'
            // // }));
            // const message = {
            //     from: 'noreply@kidzjoy.org', // sender address
            //     to: req.body.email, // list of receivers
            //     subject: "Signup Verification", // Subject line
            //     // text: "Hello world?", // plain text body
            //     // text: otp, // html body,
            //     template: 'mail',
            //     context: {
            //         otp: otp,
            //         text: "Let's reset your password, your OTP is"
            //     }
            // };

            // transporter.verify(function (error, success) {
            //     if (error) {
            //       console.log(error);
            //     } else {
            //       console.log("Server is ready to take our messages");
            //     }
            //   });

            // transporter.sendMail(message, function (error, info) {
            //     if (error) {
            //         let data = EmailOtp.create({
            //             email: req.body.email,
            //             otp: otp
            //         })
            //             .then(result => {
            //                 axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
            //                     .then(response => {
            //                         if (response.data.ErrorMessage === 'Success') {
            //                             res.send({
            //                                 email_msg: "otp send failed!",
            //                                 mobile_otp: 'otp send success',
            //                                 email_error: error,
            //                             })
            //                         }
            //                         else {
            //                             res.send({
            //                                 email_msg: "otp send failed!",
            //                                 mobile_otp: 'otp send failed!',
            //                                 email_error: error,
            //                                 mbile_error: response.data
            //                             })
            //                         }

            //                     })
            //                 // console.log(result)                       
            //             })

            //     }
            //     else {

            //         let data = EmailOtp.create({
            //             email: req.body.email,
            //             otp: otp
            //         })
            //             .then(result => {
            //                 axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
            //                     .then(response => {
            //                         // console.log(response.data)
            //                         if (response.data.ErrorMessage === 'Success') {
            //                             res.send({
            //                                 email_msg: 'sent msg',
            //                                 mobile_otp: 'otp send success',
            //                                 data: info.response
            //                             })
            //                         }
            //                         else {
            //                             res.send({
            //                                 email_msg: 'sent msg',
            //                                 mobile_otp: 'otp send failed!',
            //                                 data: info.response
            //                             })
            //                         }
            //                     })
            //                 // console.log(result)                       
            //             })
            //     }
            // })
        }
        else {
            res.json({
                message: 'emptyFields',
                result: 'email or mobileno Field is Empty'
            })
        }
    }
    catch {
        console.log(err)
        res.send({
            msg: 'Invalid Request',
            error: err
        })
    }
}
var otpsendFunction = async (mobileno, email) => {
    try {
        const otp = randomize('0000')
        if (mobileno && email && otp) {
            let transporter = nodemailer.createTransport(smtpTransport({
                    service:"gmail",
                // host: "giowm1055.siteground.biz",
                port: 465,
                debug: true,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                    pass: 'tjzxophalqmeqdqc', // generated ethereal password
                }
                ,
                tls: {
                    // do not fail on invalid certs
                    rejectUnauthorized: true
                }
            }));
            const message = {
                from: 'noreply@kidzjoy.org', // sender address
                to: email, // list of receivers
                subject: "Signup Varification", // Subject line
                // text: "Hello world?", // plain text body
                text: otp, // html body
            };

            // transporter.verify(function (error, success) {
            //     if (error) {
            //       console.log(error);
            //     } else {
            //       console.log("Server is ready to take our messages");
            //     }
            //   });

            transporter.sendMail(message, function (error, info) {
                if (error) {
                    let data = EmailOtp.create({
                        email: email,
                        otp: otp
                    })
                        .then(result => {
                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=91${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                .then(response => {
                                    if (response.data.ErrorMessage === 'Success') {
                                        res.send({
                                            email_msg: "otp send failed!",
                                            mobile_otp: 'otp send success',
                                            email_error: error,
                                        })
                                    }
                                    else {
                                        res.send({
                                            email_msg: "otp send failed!",
                                            mobile_otp: 'otp send failed!',
                                            email_error: error,
                                            mbile_error: response.data
                                        })
                                    }

                                })
                            // console.log(result)                       
                        })

                }
                else {

                    let data = EmailOtp.create({
                        email: email,
                        otp: otp
                    })
                        .then(result => {
                            axios.get(`https://www.smsgatewayhub.com/api/mt/SendSMS?APIKey=pZ1CggXbQ0unqpvTeC1dtA&senderid=KIDJOY&channel=2&DCS=0&flashsms=0&number=91${mobileno}&text=Dear User, ${otp} is your OTP to verify your account on KIDZJOY OTT Platform. Please do not share the OTP with anyone. www.kidzjoy.org&route=DLT ROUTE&EntityId=1201162322694216177&dlttemplateid=1207163317765938881`)
                                .then(response => {
                                    // console.log(response.data)
                                    if (response.data.ErrorMessage === 'Success') {
                                        res.send({
                                            email_msg: 'sent msg',
                                            mobile_otp: 'otp send success',
                                            data: info.response
                                        })
                                    }
                                    else {
                                        res.send({
                                            email_msg: 'sent msg',
                                            mobile_otp: 'otp send failed!',
                                            data: info.response
                                        })
                                    }
                                })
                            // console.log(result)                       
                        })
                }
            })
        }
        else {
            res.json({
                message: 'emptyFields',
                result: 'email or mobileno Field is Empty'
            })
        }
    }
    catch (err) {
        console.log(err)
        res.send({
            msg: 'error',
            error: err
        })
    }
}
// otp send by find account
var findaccount = (req, res) => {
    try {
        console.log(req.body)
        if (req.body.account) {
            con.connect(function (err) {
                if (err) throw err;
                query = `SELECT * FROM customers WHERE email=? OR mobileno=?`
                con.query(query, [req.body.account, `91${req.body.account}`], function (err, result) {
                    if (err) {
                        res.status(404).send({
                            msg: 'Invalid Request',
                            err: err
                        })
                    }
                    else {
                        if (result.length > 0) {
                            const data = {
                                mobileno: result[0].mobileno,
                                email: result[0].email
                            }
                            console.log(data)
                            //   axios.post('http://api.kidzjoy.org/api/sendotpemail',data)
                            //   .then(response=>{
                            //  console.log(response)
                            //   res.json({
                            //       msg:'Success Sent OTP',
                            //       detail:result,
                            //   })
                            //   })
                            //   .catch(err=>{
                            //       console.log(err)
                            //   })
                            delete result[0].password;
                            res.status(200).send({
                                msg: 'Detail Found Success',
                                result: result
                            })
                        }
                        else {
                            res.status(200).send({
                                msg: 'Detail Not Found',
                                result: result
                            })
                        }

                    }
                });

            });
        }
        else {
            res.send({
                msg: 'Request Is Empty'
            })
        }
    } catch (err) {
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}

var findotpemail = (req, res) => {
    try {
        const email = req.body.email;
        const otp = req.body.otp;
        EmailOtp.findAll({
            where: {
                email: email, otp: otp
            }
        })
            .then(result => {
                if (result.length > 0) {
                    console.log(res)
                     // device_token Store 
                                    if(req.body.device_token)
                                    {
                                        Customer.update(
                                             { device_token:  req.body.device_token},
                                             { 
                                                 where: {email: email}
                                             }
                                         )
                                    }
                                   
                                    // End Device_token
                    res.send({
                        msg: 'otp  find',
                        result: result
                    })
                }
                else {
                    // EmailOtp.findAll({
                    //     where:{
                    //        email 
                    //     }
                    // })
                    console.log('otp not find')
                    res.send({
                        msg: 'otp not find'
                    })
                }
            })
            .catch(err => {
                console.log('otp not find')
                res.send({
                    msg: 'otp not find'
                })

            })
    }
    catch (err) {
        res.send({
            msg: 'otp not find'
        })
    }

}
var findotpemailOld = (req, res) => {
    try {
        const email = req.body.email;
        const otp = req.body.otp;
        EmailOtp.findAll({
            where: {
                email: email, otp: otp
            }
        })
            .then(result => {
                if (result.length > 0) {
                    console.log(res)
                    res.send({
                        msg: 'otp  find',
                        result: result
                    })
                }
                else {
                    // EmailOtp.findAll({
                    //     where:{
                    //        email 
                    //     }
                    // })
                    console.log('otp not find')
                    res.send({
                        msg: 'otp not find'
                    })
                }
            })
            .catch(err => {
                console.log('otp not find')
                res.send({
                    msg: 'otp not find'
                })

            })
    }
    catch (err) {
        res.send({
            msg: 'otp not find'
        })
    }

}

// send otp for login email account user
var findEmailandSendOtp = async (req, res) => {
    try {
        const email = req.body.email;
        Customer.findAll({
            where: {
                email: email
            }
        })
            .then(result => {
                if (result.length > 0) {
                    let transporter = nodemailer.createTransport({
                        //  service:"gmail",
                        host: "giowm1128.siteground.biz",
                        port: 465,
                        debug: true,
                        secure: true, // true for 465, false for other ports
                        auth: {
                            user: 'bhanudaksh140396@gmail.com', // generated ethereal user
                            pass: 'tjzxophalqmeqdqc', // generated ethereal password
                        },
                        tls: {
                            // do not fail on invalid certs
                            rejectUnauthorized: false
                        }
                    });
                    const message = {
                        from: 'noreply@kidsflixx.com', // sender address
                        to: req.body.email, // list of receivers
                        subject: "Signup Varification", // Subject line
                        // text: "Hello world?", // plain text body
                        text: randomize('0000'), // html body
                    };



                    transporter.sendMail(message, function (error, info) {
                        if (error) {
                            console.log(error)
                            console.log('not sent email')
                            res.send({
                                msg: "error"
                            })
                        }
                        else {

                            let data = EmailOtp.create({
                                email: req.body.email,
                                otp: message.text
                            })
                                .then(result => {
                                    console.log(result)
                                    res.send({
                                        msg: 'sent msg',
                                        data: info.response
                                    })
                                })
                        }
                    })
                    // console.log(res)
                    // res.send({
                    //     msg:'otp  find',
                    //     result:result
                    // })
                }
                else {
                    console.log('email not find')
                    res.send({
                        msg: 'email not find'
                    })
                }
            })
            .catch(err => {
                console.log('email not find')
                res.send({
                    msg: 'email not find'
                })

            })
    }
    catch (err) {
        res.send({
            msg: 'otp not find'
        })
    }




}


module.exports = {
    sendEmail, findotpemail, findEmailandSendOtp, findaccount, sendForgetPasswordsendemail,
    sendEmailForMobileapp
}