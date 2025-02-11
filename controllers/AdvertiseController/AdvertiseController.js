var db = require('../../config/database')

const con = require('../../config/db_config');
var db = require('../../config/database')
var Adcounter = db.adCounter;
var Videocounter = db.videoAdCounter
var axios = require('axios');


var fetchad = async (req, res) => {
    try {
        const category_id = req.body.category_id;
        const subcategory_id = req.body.subcategory_id;
        const video_id = req.body.video_id;
        const apidata = {
            "video_id": video_id,
            "category_id": category_id,
            "sub_category_id": subcategory_id,
            "video_length": "400000"
        }
        axios.post('https://cinemaadm.testersgroup.com/api/get-adv', apidata)
            .then(respons => {
                console.log(respons)
                res.status(200).json({
                    success: true,
                    result: respons.data
                })
            })
            .catch(err => {
                res.status(400).json({
                    success: false,
                    err: err
                })
            })

    }
    catch (err) {
        res.json({
            msg: err
        })
    }
}
// var videoadvertiseList=async(req,res)=>{
//     try{
//         const category_id=req.params.category_id;
//         const subcategory_id=req.params.subcategory_id;
//         const video_id=req.params.video_id;
//         const apidata={
//             "video_id": "130",
//            "category_id": "1",
//            "sub_category_id": "3",
//            "video_length": "30"
//        }


//         let data = `
//         <VAST xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:noNamespaceSchemaLocation="vast.xsd" version="3.0">
//         <Ad id="1570030">
// <InLine>
// <AdSystem> Adsterra </AdSystem>

// <AdTitle> Campaign ID 512992 </AdTitle>
// <Impression>
// <![CDATA[ http://localhost:3000/ ]]>
// </Impression>
// <Creatives>
// <Creative>
// <Linear>
// <Duration> 00:00:30 </Duration>
// <VideoClicks>
// <ClickThrough>
// <![CDATA[ http://localhost:3000/adminVideoPlayer ]]>
// </ClickThrough>
// <ClickTracking>
// <![CDATA[ http://localhost:3000/adminVideoPlayer ]]>
// </ClickTracking>
// </VideoClicks>
// <MediaFiles>
// <MediaFile id="1570030" delivery="progressive" type="video/mp4" width="850" height="480">
// <![CDATA[ https://api.kidzjoy.org/api/videostream/2022-01-22 16:08:17.162307.image_picker5780260087477139266.mp4]]>
// </MediaFile>
// </MediaFiles>
// </Linear>
// </Creative>
// </Creatives>
// </InLine>
// </Ad>
// </VAST>
//         `;
//         // var options= {
//         //     root:path.join(__dirname)
//         // };
//         // var filename= "file.xml"
//         // res.sendFile(filename,options,function(err){
//         //     if(err){
//         //         console.log(err)
//         //     }
//         //     else{
//         //         console.log('sent')
//         //     }
//         // })
//     //    data += `<products>`;

//         //   data += `<item> 
//         //      <name>Product: Tool </name>
//         //      <price>${100}</price>
//         //   </item>`;
//        // let xmlDoc = libxmljs2.parseXml(data);

//         // data += `</products>`;
//        // res.setHeader('Access-Control-Allow-Origin','localhost:3001');
//         // res.setHeader('Access-Control-Allow-Methods', 'GET,HEAD, POST, OPTIONS, PUT, PATCH, DELETE');
//         // res.header("Access-Control-Allow-Headers", "Origin,Access-Control-Request-Method,Access-Control-Request-Headers, X-Requested-With, Content-Type, Accept","Authortization");
//         // res.setHeader('Access-Control-Allow-Credentials', true);
//        res.header("Content-Type", "application/xml");
//        res.status(200).send(data);
//     }
//     catch(err){
//         res.json({
//             msg:'Invalid Request',
//             err:err
//         })
//     }
// }
var videoadvertiseLists= async (req, res) => {
    try {
        console.log(req.params.addid)
        console.log("req.params.addid")
        const offset = 'skipoffset="00:00:10"'
        let data = `
        <VAST version="3.0">
<Ad id="1234567800998876543">
<InLine>
<AdSystem> Passion Play Digital </AdSystem>
<AdTitle> Inhouse ads </AdTitle>
<Impression id="imp1">
<![CDATA[ impression ]]>
</Impression>
<Creatives>
<Creative id="1">
<Linear ${offset}>
<Duration>00:00:35</Duration>
<TrackingEvents>
<Tracking event="start">
<![CDATA[ trackingevent/start ]]>
</Tracking>
<Tracking event="pause">
<![CDATA[ trackingevent/stop ]]>
</Tracking>
</TrackingEvents>
<VideoClicks>
                            <ClickThrough>
                            <![CDATA[ https://kidzjoy.org/ ]]>
                            </ClickThrough>
                            </VideoClicks>
<MediaFiles>
<MediaFile delivery="progressive" type="video/mp4">
<![CDATA[ https://cinemaadm.testersgroup.com/storage/a_files/1654088104_animation sample video 2+min.mp4 ]]>
</MediaFile>
</MediaFiles>
</Linear>
</Creative>
</Creatives>
</InLine>
</Ad>
</VAST>
        `
        res.header("Content-Type", "application/xml");
        res.status(200).send(data);
    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}

var videoadvertiseList = async (req, res) => {
    try {
        console.log(req.params.addid)
        console.log("req.params.addid")
        con.connect(function (err) {
            if (err) throw err;
            const query = 'SELECT * FROM advertisements WHERE id= ?';
            // const query = 'SELECT * FROM kidzjoy_kidsflixx.advertisements where id=31'
            con.query(query, [req.params.addid], function (err, result) {
                if (err) {
                    console.log("err")
                    res.json({
                        msg: 'Invalid Request',
                        err: err
                    })
                }
                else {
                    console.log(result)
                    if (result.length != 0) {
                        const offset = result[0].skip_ad_option === 1 ? `skipoffset="00:00:05"` : 'skipoffset=""'
                        if (result && result[0].type === 'video') {
                            const url = `https://cinemaadm.testersgroup.com${result[0].file_path}`
                            const redirect = `${result[0].url}`
                            let data = `
                    <VAST version="3.0">
                    <Ad id="1234567800998876543">
                    <InLine>
                    <AdSystem> Passion Play Digital </AdSystem>
                    <AdTitle> Inhouse ads </AdTitle>
                    <Impression id="imp1">
                    <![CDATA[ impression ]]>
                    </Impression>
                    <Creatives>
                    <Creative id="1">
                    <Linear ${offset}>
                    <Duration>00:00:35</Duration>
                    <TrackingEvents>
                    <Tracking event="start">
                    <![CDATA[ trackingevent/start ]]>
                    </Tracking>
                    <Tracking event="pause">
                    <![CDATA[ trackingevent/stop ]]>
                    </Tracking>
                    </TrackingEvents>
                    <VideoClicks>
                    <ClickThrough>
                    <![CDATA[ ${redirect} ]]>
                    </ClickThrough>
                    </VideoClicks>
                    <MediaFiles>
                    <MediaFile delivery="progressive" type="video/mp4">
                    <![CDATA[ ${url} ]]>
                    </MediaFile>
                    </MediaFiles>
                    </Linear>
                    </Creative>
                    </Creatives>
                    </InLine>
                    </Ad>
                    </VAST>
                            `                     
                            res.header("Content-Type", "application/xml");
                            res.status(200).send(data);
                        }
                        else if (result && result[0].type === 'banner') {
                            const url = `https://cinemaadm.testersgroup.com${result[0].file_path}`;
                            const redirect = `${result[0].url}`

                            let data1 = `
                        <VAST version="3.0">
<Ad id="3666781">
<InLine>
<AdSystem>https://kidzjoy.org/</AdSystem>
<AdTitle/>
<Error>
<![CDATA[ https://kidzjoy.org/ ]]>
</Error>
<Creatives>
<Creative sequence="1" id="46141490">
<NonLinearAds>
<NonLinear width="350" height="150">
<StaticResource creativeType="image/gif">
<![CDATA[ ${url} ]]>
</StaticResource>
<NonLinearClickThrough>
<![CDATA[ ${redirect} ]]>
</NonLinearClickThrough>
</NonLinear>
</NonLinearAds>
</Creative>
</Creatives>
</InLine>
</Ad>
</VAST>
                        `
                            res.header("Content-Type", "application/xml");
                            res.status(200).send(data1);
                        }
                        else if (result && result[0].type === 'textpopup') {
                            const url = `https://cinemaadm.testersgroup.com${result[0].file_path}`;
                            const redirect = `${result[0].url}`

                            let data2 = `
                        <VAST version="3.0">
<Ad id="3666781">
<InLine>
<AdSystem>https://kidzjoy.org/</AdSystem>
<AdTitle/>
<Error>
<![CDATA[ https://kidzjoy.org/ ]]>
</Error>
<Creatives>
<Creative sequence="1" id="46141490">
<NonLinearAds>
<NonLinear width="350" height="150">
<StaticResource creativeType="image/gif">
<![CDATA[ ${url} ]]>
</StaticResource>
<NonLinearClickThrough>
<![CDATA[ ${redirect} ]]>
</NonLinearClickThrough>
</NonLinear>
</NonLinearAds>
</Creative>
</Creatives>
</InLine>
</Ad>
</VAST>
                        `
                            res.header("Content-Type", "application/xml");
                            res.status(200).send(data2);
                        }
                    }
                    else {
                        // console.log(result)
                    }
                }

            })
        })
    }
    catch (err) {
        console.log(err)
        res.json({
            msg: 'Invalid Request',
            err: err
        })
    }
}

var saveadcounter = async (req, res) => {
    try {
        const ad_id = req.body.ad_id;
        const video_id = req.body.video_id;
        const user_id = req.body.user_id;
        const category_id = req.body.category_id;
        const subcategory_id = req.body.subcategory_id;
        const requestdata = {
            ad_id: req.body.ad_id,
            video_id: req.body.video_id,
            user_id: req.body.user_id,
            category_id: req.body.category_id,
            subcategory_id: req.body.subcategory_id,
        }
        if (ad_id && video_id && user_id && category_id && subcategory_id) {
            let data = await Adcounter.create(requestdata)
                .then((response_result) => {
                    res.status(200).json({
                        success: true,
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    console.log(err)
                    res.status(400).json({
                        success: false,
                        msg: "Invalid Request",
                        err: err,
                    });
                });
        }
        else {
            res.status(400).json({
                success: false,
                msg: 'field Empty'
            })
        }

    }
    catch (err) {
        res.status(500).json({
            success: false,
            msg: "Invalid Request",
            err: err
        })
    }
}

var saveVideocounter = async (req, res) => {
    try {
        const ad_id = req.body.ad_id;
        const video_id = req.body.video_id;
        const user_id = req.body.user_id;
        const category_id = req.body.category_id;
        const subcategory_id = req.body.subcategory_id;
        const requestdata = {
            ad_id: req.body.ad_id,
            video_id: req.body.video_id,
            user_id: req.body.user_id,
            category_id: req.body.category_id,
            subcategory_id: req.body.subcategory_id,
        }
        if (ad_id && video_id && user_id && category_id && subcategory_id) {
            let data = await Videocounter.create(requestdata)
                .then((response_result) => {
                    res.status(200).json({
                        success: true,
                        msg: "Success",
                        result: response_result,
                    });
                })
                .catch((err) => {
                    res.status(400).json({
                        success: false,
                        msg: "Invalid Request",
                        err: err,
                    });
                });
        }
        else {
            res.status(400).json({
                success: false,
                msg: 'field Empty'
            })
        }

    }
    catch (err) {
        res.status(500).json({
            success: false,
            msg: "Invalid Request",
            err: err
        })
    }
}
var getvideoxmlfile = async (req, res) => {
    try {
        const videolink = 'https://cinemaadm.testersgroup.com/storage/subcategory_files/1642761316_Dweep-SINGING STAR.mp4'
        let data = `
        <VAST version="3.0">
        <Ad id="1620399">
        <InLine>
        <AdSystem>https://kidzjoy.org/</AdSystem>
        <AdTitle/>
        <Impression id="exotr">
        <![CDATA[  ]]>
        </Impression>
        <Error>
        <![CDATA[ ]]>
        </Error>
        <Creatives>
        <Creative sequence="1" id="51054402">
        <Linear skipoffset="00:00:02">
        <Duration>00:00:20.54</Duration>
        <TrackingEvents>
        <Tracking id="prog_1" event="progress" offset="00:00:10.000">
        <![CDATA[ https://test.kidzjoy.org/ ]]>
        </Tracking>
        </TrackingEvents>
        <VideoClicks>
        <ClickThrough>
        <![CDATA[ https://test.kidzjoy.org/ ]]>
        </ClickThrough>
        </VideoClicks>
        <MediaFiles>
        <MediaFile delivery="progressive" type="video/mp4">
        <![CDATA[ ${videolink} ]]>
        </MediaFile>
        </MediaFiles>
        <Icons>
        <Icon>
        <IconClicks>
        <IconClickThrough>https://test.kidzjoy.org/</IconClickThrough>
        </IconClicks>
        </Icon>
        </Icons>
        </Linear>
        </Creative>
        </Creatives>
        </InLine>
        </Ad>
        </VAST>
        `

        res.header("Content-Type", "application/xml");
        res.status(200).send(data);
    }
    catch (err) {

    }
}

module.exports = {
    videoadvertiseList, fetchad, saveadcounter, saveVideocounter, getvideoxmlfile
}