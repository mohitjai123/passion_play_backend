const express = require('express');
const router = express.Router();
const fs = require('fs')



router.get('/videostream/:moviename',(req,res)=>{
  //  const videofile="videofilesWhatsApp Video 2021-03-01 at 11.19.06 AM (2).mp4"
  console.log(req.params.moviename)
    const videofile=`${req.params.moviename}`
    const path=`videos/videofiles${videofile}`;
    const stat = fs.statSync(path);
    const filesize = stat.size;
    console.log(filesize)
    const range = req.headers.range;
    if(range){
        const parts = range.replace(/bytes=/,'').split("-");
        const start = parseInt(parts[0],10);
        const end = parts[1]
        ? parseInt(parts[1],10)
        :filesize-1;
        const chunksize= (end-start)+1;
        const file = fs.createReadStream(path,{start,end});
        const head = {
            'Content-Range': `bytes ${start}-${end}/${filesize}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunksize,
            'Content-Type': 'video/mp4',
        };
        res.writeHead(206, head);
        file.pipe(res);
    }
    else {
        const head = {
            'Content-Length': filesize,
            'Content-Type': 'video/mp4',
        };
        res.writeHead(200, head);
        fs.createReadStream(path).pipe(res);
    }
});

// router.post('/getthumbnail',(req,res)=>{

// })

router.get('/fetchUplaodImage/:moviename',(req,res)=>{
    //  const videofile="videofilesWhatsApp Video 2021-03-01 at 11.19.06 AM (2).mp4"
   // console.log(req.params.moviename)
      const videofile=`${req.params.moviename}`
      console.log(videofile)
  //  const videofile=`imageSchool Dance.jpg`

      const path=`videofileimage/image${videofile}`;
      const stat = fs.statSync(path);
      const filesize = stat.size;
      const range = req.headers.range;
      if(range){
          const parts = range.replace(/bytes=/,'').split("-");
          const start = parseInt(parts[0],10);
          const end = parts[1]
          ? parseInt(parts[1],10)
          :filesize-1;
          const chunksize= (end-start)+1;
          const file = fs.createReadStream(path,{start,end});
          const head = {
              'Content-Range': `bytes ${start}-${end}/${filesize}`,
              'Accept-Ranges': 'bytes',
              'Content-Length': chunksize,
              'Content-Type': 'video/png',
          };
          res.writeHead(206, head);
          file.pipe(res);
      }
      else {
          const head = {
            //  'Content-Length': fileSize,
              'Content-Type': 'video/jpeg',
          };
          res.writeHead(200, head);
          fs.createReadStream(path).pipe(res);
      }
  });

module.exports = router;