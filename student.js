var express = require('express');
var app = express();
var pool = require('./db');

app.use(express.json());


app.post('/add', function(req, res) {
    try {
        var i = 1;

        function insertStudent() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "students added successfully"
                });
            }

            pool.query(
                'INSERT INTO student (sid, sname, age, gendar, blooggroup) VALUES ($1, $2, $3, $4, $5)',
                [
                    req.body[i].sid,
                    req.body[i].sname,
                    req.body[i].age,
                    req.body[i].gendar,
                    req.body[i].blooggroup
                ],
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message: "database error",
                            error: err.message
                        });
                    }
                    i++;
                    insertStudent();
                }
            );
        }

        insertStudent();

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
});


app.get('/list', function(req, res) {
    try {
        pool.query('SELECT * FROM student', function(err, result) {
            if (err) {
                return res.status(500).json({
                    message: "Database error",
                    error: err.message
                });
            }

            res.status(200).json(result.rows);
        });
    }
    catch(err) {
        res.status(500).json({
            message: "Database error",
            error: err.message
        });
    }
});


app.get('/view/:sid', function(req, res) {
    try {
        var sid = req.params.sid;

        pool.query(
            'SELECT * FROM student WHERE sid = $1',
            [sid],
            function(err, result) {
                if (err) {
                    return res.status(500).json({
                        message: "Database error",
                        error: err.message
                    });
                }

                if (result.rows.length === 0) {
                    return res.status(404).json({
                        message: "Student not found"
                    });
                }

                res.status(200).json(result.rows[0]);
            }
        );
    }
    catch(err) {
        res.status(500).json({
            message: "Database error",
            error: err.message
        });
    }
});
app.put('/update/:sid',function(req,res){
    try{
    var sid = req.params.sid;
    pool.query('update student set sname=$1,age=$2,gendar=$3,blooggroup=$4 where sid=$5',
        [   req.body[0].sname,
            req.body[0].age,
            req.body[0].gendar,
            req.body[0].blooggroup,
            sid],
            function(err,result){
                if(err){
                    return res.status(500).json({
                        message:"database error",
                        error:err.message
                    });
                }
                if(result.rowCount===0){
                    return res.status(404).json({
                        message:"student not found"
                    });
                }
                res.status(200).json({
                    message:"student updated successfully"
                });
            }
    )
}
    catch(err){
        res.status(500).json({
            message:"database error"
        })
    }
});

app.listen(4000, function() {
    console.log("server is running on port 4000");
});
