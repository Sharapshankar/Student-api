
var express = require('express');
var app = express();
var pool = require('./db');

app.use(express.json());

app.post('/products', function(req, res) {
    try {
        var i = 0;
        var count = 0;
        var data = [];

        var key = req.body[0].key;
        if (key == 'add') {

            for (i=0;i<request.body.length;i++) {
                if (req.body[i].key != 'add') {
                    return res.status(400).json({
                        message: "invalid key"
                    });
                }
            }
            for (i = 0; i < req.body.length; i++) {

                var po_id = req.body[i].po_id;
                var po_code = req.body[i].po_code;
                var po_name = req.body[i].po_name;
                var po_company = req.body[i].po_company;
                var po_address = req.body[i].po_address;
                pool.query(
                    'insert into products(po_id,po_code,po_name,po_company,po_address) VALUES($1,$2,$3,$4,$5)',
                    [po_id, po_code, po_name, po_company, po_address],
                    function(err, result) {
                        if (err) {
                            return res.status(500).json({
                                message: "database error",
                                error: err.message
                            });
                        }

                        count++;
                        if (count == req.body.length) {
                            return res.status(200).json({
                                message: "product added successfully",
                                data: count,
                                result: data
                            });
                        }
                    }
                );
            }
        }
        else if (key == 'update') {
            for (i = 0; i < req.body.length; i++) {
                if (req.body[i].key != 'update') {
                    return res.status(400).json({
                        message: "invalid key"
                    });
                }
            }
            for (i = 0; i < req.body.length; i++) {
                var po_id = req.body[i].po_id;
                var po_code = req.body[i].po_code;
                var po_name = req.body[i].po_name;
                var po_company = req.body[i].po_company;
                var po_address = req.body[i].po_address;
                pool.query(
                    'update products set po_code=$1, po_name=$2, po_company=$3, po_address=$4 where po_id=$5',
                    [po_code, po_name, po_company, po_address, po_id],
                    function(err, result) {
                        if (err) {
                            return res.status(500).json({
                                message: "database error",
                                error: err.message
                            });
                        }
                        count++;
                        if (count == req.body.length) {
                            return res.status(200).json({
                                message: "product updated successfully",
                                data: count,
                                result: data
                            });
                        }
                    }
                );
            }
        }
        else if (key == 'view') {
            var po_id = req.body[0].po_id;
            pool.query(
                'select * from products where po_id=$1',
                [po_id],
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message: "database error",
                            error: err.message
                        });
                    }

                    if (result.rows.length == 0) {
                        return res.status(404).json({
                            message: "product not found"
                        });
                    }

                    return res.status(200).json({
                        message: "product viewed successfully",
                        result: result.rows[0]
                    });
                }
            );
        }
        else if (key == 'list') {
            pool.query(
                'select * from products',
                function(err, result) {
                    if (err) {
                        return res.status(500).json({
                            message: "database error",
                            error: err.message
                        });
                    }
                    return res.status(200).json({
                        message: "product list successfully",
                        data: result.rows.length,
                        result: result.rows
                    });
                }
            );
        }
        else {
            return res.status(400).json({
                message: "invalid key"
            });
        }

    }
    catch(err) {
        return res.status(500).json({
            message: "server error",
            error: err.message
        });
    }
});

app.listen(8000, function() {
    console.log('server is running on port 8000');
});
