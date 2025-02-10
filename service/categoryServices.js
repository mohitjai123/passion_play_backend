const con = require('../config/db_config');

var categoryServices={
checkCategoryStatus: function (category_id, req, res) {
    return new Promise(function (resolve, reject) {
      con.connect(function (err) {
        if (err) throw err;
        const query='SELECT * FROM categories WHERE id=? AND status=?';
        con.query(query,[category_id,"1"],function(err,result){
           if(err){
            return  reject(err)
           }
           resolve(result)
        })
    })
        // db.query('INSERT INTO users SET ?', user, function (err, result) {
        //     if (err) {
        //         return  reject(err);
        //     }
        //     resolve(result);
        // });
    });

}
}
module.exports=categoryServices