var express = require('express')
var app =express();
var pool =require('./db');
app.use(express.json());

app.post('/add', function(req, res) {
    try {
        var i = 0;
        var count=0;

        for (var i = 0; i < req.body.length; i++) {
            var key = req.body[i].key;
            var emp_id = req.body[i].emp_id;
            var emp_code = req.body[i].emp_code;
            var emp_name = req.body[i].emp_name;
            var emp_company=req.body[i].emp_company;
            var emp_address = req.body[i].emp_address;
            
            if (key != 'add_value') {
                return res.status(400).json({
                    message: "Invalid key"
                });
            }
            pool.query(
                'insert into employee_comp(emp_id,emp_code,emp_name,emp_company,emp_address)values($1,$2,$3,$4,$5)',
                [emp_id,emp_code,emp_name,emp_company,emp_address],
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message:"database error",
                            error:err.message
                        });
                    }
                    count++;
                    if(count == req.body.length){
                    return res.status(200).json({
                    message:'employee add successfully',
                    data:count,
                    result:result.rows[i] })
                
                    }
                    });
                }
            }
    catch (err) {
        return res.status(500).json({
            message: "Database error",
            error: err.message
        });
    }
    }
);

app.post('/view',function(req,res){
    try{
        var {key,emp_id}=req.body;
        if(key=='view'){
            pool.query('select emp_code,emp_name,emp_address from employee_comp where emp_id=$1',
                [emp_id],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'data base error',
                            error:err.message
                        });
                    }
                    res.status(200).json({
                        message:'data fetched successfully',
                        result:result.rows
                    });
                });
            }
        }
    catch(err){
        return res.status(500).json({
            message:'database erroe',
            error:err.message
        });
    }
});

app.post('/list', function(req, res) {
    try {
        var key = req.body.key;

        if (key == 'listed') {
            pool.query("select emp_name || ' - ' || emp_code as emp_information from employee_comp order by emp_name;", 
                function(err, result) {
                if (err) {
                    return res.status(500).json({
                        message: 'database error',
                        error: err.message
                    });
                }

                return res.status(200).json({
                    message: 'data successfully listed',
                    data: result.rows
                });
            });
        } else {
            return res.status(400).json({
                message: 'Invalid key'
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: 'database error',
            error: err.message
        });
    }
});
app.post('/list_data',function(req,res){
    try{
    var key = req.body.key;
    if(key=='list'){
        pool.query('select*from employee_comp order by emp_id' ,
            function(err,result){
                if(err){
                    return res.status(500).json({
                        message:'database error',
                        error:err.message
                    });
                }
                res.status(200).json({
                    message:'data successfullt listed',
                    data:result.rows
                });
            }
        )
    }else{
        return res.status(404).json({
            message:"data not found"
        });
    }
}
    catch(err){
        return res.status(500).json({
            message:"database error",
            error:err.message
        });

    }
})
app.listen(7000,function(){
    console.log('server running port number 7000')
});