var express = require('express');
var app = express();
var pool = require('./db');
app.use(express.json());

app.post('/add_value',function(req,res){
    try{
        var{key,comp_id,comp_name,comp_address,comp_email,comp_phone}=req.body[0];
        if(key=="add"){
            pool.query('insert into company (comp_id,comp_name,comp_address,comp_email,comp_phone)values($1,$2,$3,$4,$5)',
                [comp_id,comp_name,comp_address,comp_email,comp_phone],
                function(err,result){
                    if(err){
                    if(err.constraint === 'comp_name_unique'){
                        return res.status(400).json({
                            message:'company name already exists'
                        });
                    }
                    return res.status(500).json({
                        message: 'Database error',
                        error:err.message
                    });
                    }
                return res.status(200).json({
                    message:'company add successfully',
                    result:result.rows[0]
                });
                }
            )
        }
        else if(key=="update"){
            pool.query('update company set comp_name=$1,comp_address=$2,comp_email=$3,comp_phone=$4 where comp_id=$5',
                [comp_name,comp_address,comp_email,comp_phone,comp_id],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:"database error",
                            error:err.message
                        });
                    }
                    if(result.rowCount==0){
                        return res.status(404).json({
                            message:"company not found"
                        });
                    }
                    res.status(200).json({
                        message:"update data successfully"
                    });
                }
            );

        }
        else {
            return res.status(404).json({
                message:'invalid key'
            });
        }
    }
    catch(err){
            return res.status(500).json({
                message:'databse error',
                error:err.message

    });
    }
}
);

app.post('/alter',function(req,res)
{
    try{
        pool.query('alter table employee add column reporting_tl varchar(50)',
            function(err,result){
                if(err){
                    return res.status(500).json({
                        message:'database error',
                        error:err.message
                    });
                }
                res.status(200).json({
                message:'add column successfully'
            }
        );
    }
)
    }
    catch{
        res.status(500).json({
            message: "Database error",
            error: err.message
        })
}
}
);

app.post('/update', function(req, res) {
    try {
        var i = 0;
        var updated = 0;

        for (var i = 0; i < req.body.length; i++) {
            var key = req.body[i].key;
            var emp_id = req.body[i].emp_id;
            var reporting_tl = req.body[i].reporting_tl;

            if (key != 'update') {
                return res.status(400).json({
                    message: "Invalid key"
                });
            }

            pool.query(
                'update employee set reporting_tl = $1 where emp_id = $2',
                [reporting_tl, emp_id],
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message:"database error",
                            error:err.message
                        })
                    }

                    updated++;

                    if (updated == req.body.length) {
                        return res.status(200).json({
                            message: "All employee data updated successfully",
                            total_updated: updated
                        });
                    }
                }
            );
        }
    } catch (err) {
        return res.status(500).json({
            message: "Database error",
            error: err.message
        });
    }
});
app.post('/reportingtlcount', function(req, res) {
    try {
        var {key}=req.body;

        if (key == "count") {
            pool.query(
                'select reporting_tl,count(*)from employee group by reporting_tl',
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message: "database error",
                            error: err.message
                        });
                    }

                    res.status(200).json({
                        message: "data fetched successfully",
                        data: result.rows
                    });
                }
            );
        } else {
            return res.status(400).json({
                message: "invalid key"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: "database error",
            error: err.message
        });
    }
});

app.post('/list',function(req,res){
    try{
        var{key,reporting_tl}=req.body;
        if(key=="reporting_tl1"){
            pool.query('select emp_name from employee where lower(reporting_tl)=lower($1)',
                [reporting_tl],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'database error',
                            error:err.message
                        });
                    }
                    res.status(200).json({
                        message:'data fetched successfully',
                        data:result.rows
                    });
                }
            )
        }
        else if(key=="reporting_tl2"){
            pool.query('select emp_name from employee where lower(reporting_tl)=lower($1)',
                [reporting_tl],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'database error',
                            error:err.message
                        });

                    }
                    res.status(200).json({
                        message:'data fetched successfully',
                        data:result.rows
                    });
                }
            )
        }
        else if(key=="reporting_tl3"){
            pool.query('select emp_name from employee where lower(reporting_tl)=lower($1)',
                [reporting_tl],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'database error',
                            error:err.message
                        });

                    }
                    res.status(200).json({
                        message:'data fetched successfully',
                        data:result.rows
                    });
                })
            }
        else if(key=="reporting_tl4"){
            pool.query('select emp_name from employee where lower(reporting_tl)=lower($1)',
                [reporting_tl],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'database error',
                            error:err.message
                        });

                    }
                    res.status(200).json({
                        message:'data fetched successfully',
                        data:result.rows
                    });
                })
            }
        else if(key=="reporting_tl5"){
            pool.query('select emp_name from employee where lower(reporting_tl)=lower($1)',
                [reporting_tl],
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:'database error',
                            error:err.message
                        });

                    }
                    res.status(200).json({  
                        message:'data fetched successfully',
                        data:result.rows
                    });
                })
            }
        else {
            return res.status(404).json({
                message:'invalid key'
            });
        }
    }
    catch (err) {
        return res.status(500).json({
            message: "database error",
            error: err.message
        });
    }
}
);

app.listen(6000,function(){
    console.log('server running port number 6000')
})