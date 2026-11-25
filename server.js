var express = require('express');
var app = express();
var pool = require('./db');
app.use(express.json());

app.post('/company', function(req, res) {
    try {
        var i = 0;

        function insertcompany() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "companies added successfully"
                });
            }

        pool.query(
            'INSERT INTO company VALUES ($1, $2, $3, $4)',
            [req.body[i].comp_id,
            req.body[i].comp_name,
            req.body[i].comp_address,
            req.body[i].comp_phone],
            function(err, result) {
                if (err) {
                    if(err.constraint == 'comp_name_unique'){
                        return res.status(400).json({
                            message:'company name already exists',
                            error:err.message
                        })
                    }
                    return res.status(400).json({
                        message: 'Company insert failed',
                        error: err.message
                    });
                }
                i++;
                insertcompany();
            }
        );
    }
    insertcompany();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);
app.post('/Distributors', function(req, res) {
    try {
        var i = 0;

        function insertDistributors() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "distributors added successfully"
                });
            }

        pool.query(
            'INSERT INTO distributors VALUES ($1, $2, $3, $4, $5)',
            [req.body[i].dis_id,
            req.body[i].dis_name,
            req.body[i].dis_address,
            req.body[i].dis_phone,
            req.body[i].comp_id],
            function(err, result) {
                if (err) {
                    return res.status(400).json({
                        message: 'Distributor insert failed',
                        error: err.message
                    });
                }
                i++;
                insertDistributors();
            }
        );
    }
    insertDistributors();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);

app.post('/Employee', function(req, res) {
    try {
        var i = 0;

        function insertEmployee() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "employees added successfully"
                });
            }

        pool.query(
            'INSERT INTO employee VALUES ($1, $2, $3, $4)',
            [req.body[i].emp_id,
            req.body[i].emp_name,
            req.body[i].emp_phone,
            req.body[i].dis_id],
            function(err, result) {
                if (err) {
                    return res.status(400).json({
                        message: 'Employee insert failed',
                        error: err.message
                    });
                }
                i++;
                insertEmployee();
            }
        );
    }
    insertEmployee();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);

app.post('/Product', function(req, res) {
    try {
        var i = 0;

        function insertProduct() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "products added successfully"
                });
            }

        pool.query(
            'INSERT INTO product VALUES ($1, $2, $3, $4)',
            [req.body[i].product_id,
            req.body[i].product_name,
            req.body[i].product_price,
            req.body[i].comp_id],
            function(err, result) {
                if (err) {
                    return res.status(400).json({
                        message: 'Product insert failed',
                        error: err.message
                    });
                }
                i++;
                insertProduct();
            }
        );
    }
    insertProduct();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);

app.post('/Outlet', function(req, res) {
    try {
        var i = 0;

        function insertOutlet() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "outlets added successfully"
                });
            }

        pool.query(
            'INSERT INTO outlet VALUES ($1, $2, $3, $4,$5)',
            [req.body[i].outlet_id,
            req.body[i].outlet_name,
            req.body[i].outlet_address,
            req.body[i].comp_id,
            req.body[i].dis_id],
            function(err, result) {
                if (err) {
                    return res.status(400).json({
                        message: 'Outlet insert failed',
                        error: err.message
                    });
                }
                i++;
                insertOutlet();
            }
        );
    }
    insertOutlet();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);
app.post('/OrderDetails', function(req, res) {
    try {
        var i = 0;

        function insertOrderDetails() {
            if (i == req.body.length) {
                return res.status(201).json({
                    message: "order details added successfully"
                });
            }

        pool.query(
            'INSERT INTO outlet_order_details VALUES ($1, $2, $3, $4,$5,$6,$7,$8,$9)',
            [req.body[i].order_id,
            req.body[i].order_date,
            req.body[i].quantity,
            req.body[i].price,
            req.body[i].comp_id,
            req.body[i].dis_id,
            req.body[i].emp_id,
            req.body[i].product_id,
            req.body[i].outlet_id
            ],
            function(err, result) {
                if (err) {
                    return res.status(400).json({
                        message: 'Order details insert failed',
                        error: err.message
                    });
                }
                i++;
                insertOrderDetails();
            }
        );
    }
    insertOrderDetails();

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
    }
);

app.put('/update/:comp_id',function(req,res){
    try{
        var comp_id = req.params.comp_id;
        pool.query('update company set comp_name=$1,comp_address=$2,comp_phone=$3 where comp_id=$4',
                [req.body[0].comp_name,
                req.body[0].comp_address,
                req.body[0].comp_phone,
                comp_id],
                function(err,result){
                    if (err){
                        return res.status(500).json({
                            message:'data base error',
                            error:err.message
                        });
                    }
                    if(result.rowCount===0){
                        return res.status(404).json({
                            message:'company not found'
                        });
                    }
                    res.status(200).json({
                        message:'company update successfully'
                    });
                }
            )
        }
        catch{
            res.status(500).json({
                message:'databse error'
                
            });
        }
    }
);

app.post('/add',function(req,res){
    try{
    pool.query('alter table company add column comp_email varchar(50)',
        function(err,result){
            if(err){
                return res.status(500).json({
                    message:"data base error",
                    error:err.message
                });
            }
            res.status(200).json({
                message:'add column successfully'
            });
        }
    )
}
catch{
        res.status(500).json({
            message: "Database error",
            error: err.message
});
}
}
);

app.put('/updateemail',function(req,res){
    try{
        var data = req.body;
        var i=0;
        function updateemail(){
        if(i>=data.length){
            return res.status(200).json({
                message:'email update successfully'
            });
        }
        pool.query('update company set comp_email=$1 where comp_id=$2',
            [data[i].comp_email,
            data[i].comp_id
        ],function(err,result)
        {
            if(err){
                return res.status(500).json({
                    message:'data base error',
                    error:err.message
                });
            }
            i++;
            updateemail();
        }
        
        )
        }
        updateemail();
    }
    catch{
        res.status(500).json({
            message: "Database error",
            error: err.message
    });
}
});
app.get('/view/:comp_id', function(req, res) {
    try {
        var comp_id = req.params.comp_id;

        pool.query(
            'select*from company where comp_id=$1',
            [comp_id],
            function(err, result) {
                if (err) {
                    return res.status(500).json({
                        message: "Database error",
                        error: err.message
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
app.get('/list', function(req, res) {
    try {
        pool.query('select*from company', function(err, result) {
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

app.post('/shankar1', function(req, res) {
    try {

        var key = req.body[0].key;

        if (key == 'list') {

            pool.query(
                `select c.comp_id,c.comp_name,p.product_name,sum(o.quantity)as total_quantity
                from company c
                join product p
                on c.comp_id=p.comp_id
                join outlet_order_details o
                on p.product_id = o.product_id
                group by c.comp_id,c.comp_name,p.product_name
                order by c.comp_id,p.product_name
                limit 1`,
                function(err, result) {

                    if (err) {
                        return res.status(500).json({
                            message: "database error",
                            error: err.message
                        });
                    }

                    return res.status(200).json({
                        message: "product list",
                        data: result.rows
                    });
                }
            );
        }
        else if(key == "list1") {
            pool.query(
                `select e.emp_name,e.emp_id,d.dis_name,d.dis_id,sum(o.quantity) as total_quantity
                from employee e
                join distributors d
                on e.dis_id = d.dis_id
                join outlet_order_details o
                on o.emp_id = e.emp_id
                group by e.emp_name,e.emp_id,d.dis_name,d.dis_id
                order by e.emp_name desc`,
                function(err,result){
                    if(err){
                        return res.status(500).json({
                            message:"database error",
                            error:err.message
                        });
                    }
                    return res.status(200).json({
                        message:"employee list",
                        data:result.rows
                    });
                }
            )
        }
    }
    catch (err) {
        res.status(500).json({
            message: "server error",
            error: err.message
        });
    }
});



// var express = require('express');
// var app = express();
// var pool = require('./db');

// app.use(express.json());



function get_current_datetime()
{
    var date = new Date();

    return date.getFullYear() + '-' +
        String(date.getMonth() + 1).padStart(2, '0') + '-' +
        String(date.getDate()).padStart(2, '0') + ' ' +
        String(date.getHours()).padStart(2, '0') + ':' +
        String(date.getMinutes()).padStart(2, '0') + ':' +
        String(date.getSeconds()).padStart(2, '0');
}



function api_call_to_get_random_key()
{
    return Math.floor(Math.random() * 1000000);
}



app.post('/shankar', function(req, res)
{
    /**************************************************************/
    /**************** API Start Log Creation - Start **************/
    /**************************************************************/

    var comp_id = 0;
    var emp_id = 0;
    var api_call_unique_key = '';

    try
    {
        if (!Array.isArray(req.body) || req.body.length == 0)
        {
            return res.status(400).json({
                user_stat: 0,
                message: "Invalid request body"
            });
        }

        comp_id = Number(req.body[0].comp_id) || 0;
        emp_id = Number(req.body[0].emp_id) || 0;

        var req_datetime = get_current_datetime();

        var random_no = api_call_to_get_random_key();

        api_call_unique_key = req_datetime + '_' + random_no;

        var slog_emp_id = emp_id;
        var slog_type = 'S';
        var slog_priority = '0';
        var slog_error_message = "API Start Request";
        var slog_description = " ";
        var slog_application = "SALESMATIC";
        var slog_api_name = "shankar";
        var slog_key = String(req.body[0].key || '').trim();
        var slog_function_name = "shankar";

        console.log("API Start Log:", {
            comp_id: comp_id,
            emp_id: slog_emp_id,
            slog_type: slog_type,
            slog_priority: slog_priority,
            slog_error_message: slog_error_message,
            slog_description: slog_description,
            slog_application: slog_application,
            slog_api_name: slog_api_name,
            slog_key: slog_key,
            slog_function_name: slog_function_name,
            req_datetime: req_datetime,
            api_call_unique_key: api_call_unique_key
        });

        /**************************************************************/
        /**************** API Start Log Creation - End ****************/
        /**************************************************************/



        if (req.body[0].key == 'list')
        {
            try
            {
                var sql = `select c.comp_id, c.comp_name,
                p.product_name, sum(o.quantity) as total_quantity
                from company c
                join product p on c.comp_id = p.comp_id
                join outlet_order_details o
                on p.product_id = o.product_id
                group by c.comp_id, c.comp_name, p.product_name
                order by c.comp_id, p.product_name
                `;

                pool.query(sql, function(err, result)
                {
                    try
                    {
                        if (err)
                        {
                            var slog_emp_id = emp_id;
                            var slog_type = 'E';
                            var slog_priority = '1';
                            var slog_error_message = "Product list query error::" + err;
                            var slog_description = " ";
                            var slog_application = "SALESMATIC";
                            var slog_api_name = "shankar";
                            var slog_key = "list";
                            var slog_function_name = "shankar";

                            console.log(slog_error_message);

                            return res.status(500).json({
                                user_stat: 0,
                                message: "Product list query error"
                            });
                        }
                        else
                        {
                            if (result.rows.length > 0)
                            {
                                var slog_emp_id = emp_id;
                                var slog_type = 'L';
                                var slog_priority = '0';
                                var slog_error_message = "Log Request";
                                var slog_description = "Log Request";
                                var slog_application = "SALESMATIC";
                                var slog_api_name = "shankar";
                                var slog_key = "list";
                                var slog_function_name = "shankar";
                                var slog_screen_name = "Product List";
                                var unique_id = 0;

                                var response_message = {
                                    user_stat: 1,
                                    message: "product list",
                                    data: result.rows
                                };

                                console.log("Product list response:", response_message);

                                return res.status(200).json(response_message);
                            }
                            else
                            {
                                var slog_emp_id = emp_id;
                                var slog_type = 'L';
                                var slog_priority = '0';
                                var slog_error_message = "Log Request";
                                var slog_description = "Log Request";
                                var slog_application = "SALESMATIC";
                                var slog_api_name = "shankar";
                                var slog_key = "list";
                                var slog_function_name = "shankar";
                                var slog_screen_name = "Product List";
                                var unique_id = 0;

                                var response_message = {
                                    user_stat: 0,
                                    message: "product list",
                                    data: []
                                };

                                console.log("Product list response:", response_message);

                                return res.status(200).json(response_message);
                            }
                        }
                    }
                    catch(err)
                    {
                        var slog_emp_id = emp_id;
                        var slog_type = 'E';
                        var slog_priority = 'I';
                        var slog_error_message = "Product list catch error1::" + err;
                        var slog_description = " ";
                        var slog_application = "SALESMATIC";
                        var slog_api_name = "shankar";
                        var slog_key = "list";
                        var slog_function_name = "shankar";

                        console.log(slog_emp_id,slog_error_message);

                        return res.status(500).json({
                            user_stat: 0,
                            message: "Product list processing error"
                        });
                    }
                });
            }
            catch(err)
            {
                var slog_emp_id = emp_id;
                var slog_type = 'E';
                var slog_priority = 'I';
                var slog_error_message = "Product list catch error2::" + err;
                var slog_description = " ";
                var slog_application = "SALESMATIC";
                var slog_api_name = "shankar";
                var slog_key = "list";
                var slog_function_name = "shankar";

                console.log(slog_error_message);

                return res.status(500).json({
                    user_stat: 0,
                    message: "Product list error"
                });
            }
        }


        else if (req.body[0].key == 'list1')
        {
            try
            {
                var sql = `select e.emp_name, e.emp_id,
                d.dis_name, d.dis_id,
                sum(o.price*o.quantity) as total_quantity
                from employee e
                join distributors d on e.dis_id = d.dis_id
                join outlet_order_details o on o.emp_id = e.emp_id
                group by e.emp_name, e.emp_id, d.dis_name, d.dis_id
                order by e.emp_name desc;`;

                pool.query(sql, function(err, result)
                {
                    try
                    {
                        if (err)
                        {
                            var slog_emp_id = emp_id;
                            var slog_type = 'E';
                            var slog_priority = '1';
                            var slog_error_message = "Employee list query error::" + err;
                            var slog_description = " ";
                            var slog_application = "SALESMATIC";
                            var slog_api_name = "shankar";
                            var slog_key = "list1";
                            var slog_function_name = "shankar";

                            console.log(slog_error_message);

                            return res.status(500).json({
                                user_stat: 0,
                                message: "Employee list query error"
                            });
                        }
                        else
                        {
                            if (result.rows.length > 0)
                            {
                                var slog_emp_id = emp_id;
                                var slog_type = 'L';
                                var slog_priority = '0';
                                var slog_error_message = "Log Request";
                                var slog_description = "Log Request";
                                var slog_application = "SALESMATIC";
                                var slog_api_name = "shankar";
                                var slog_key = "list1";
                                var slog_function_name = "shankar";
                                var slog_screen_name = "Employee List";
                                var unique_id = 0;

                                var response_message = {
                                    user_stat: 1,
                                    message: "employee list",
                                    data: result.rows
                                };

                                console.log("Employee list response:", response_message);

                                return res.status(200).json(response_message);
                            }
                            else
                            {
                                var slog_emp_id = emp_id;
                                var slog_type = 'L';
                                var slog_priority = '0';
                                var slog_error_message = "Log Request";
                                var slog_description = "Log Request";
                                var slog_application = "SALESMATIC";
                                var slog_api_name = "shankar";
                                var slog_key = "list1";
                                var slog_function_name = "shankar";
                                var slog_screen_name = "Employee List";
                                var unique_id = 0;

                                var response_message = {
                                    user_stat: 0,
                                    message: "employee list",
                                    data: []
                                };

                                console.log("Employee list response:", response_message);

                                return res.status(200).json(response_message);
                            }
                        }
                    }
                    catch(err)
                    {
                        var slog_emp_id = emp_id;
                        var slog_type = 'E';
                        var slog_priority = 'I';
                        var slog_error_message = "Employee list catch error1::" + err;
                        var slog_description = " ";
                        var slog_application = "SALESMATIC";
                        var slog_api_name = "shankar";
                        var slog_key = "list1";
                        var slog_function_name = "shankar";

                        console.log(slog_error_message);

                        return res.status(500).json({
                            user_stat: 0,
                            message: "Employee list processing error"
                        });
                    }
                });
            }
            catch(err)
            {
                var slog_emp_id = emp_id;
                var slog_type = 'E';
                var slog_priority = 'I';
                var slog_error_message = "Employee list catch error2::" + err;
                var slog_description = " ";
                var slog_application = "SALESMATIC";
                var slog_api_name = "shankar";
                var slog_key = "list1";
                var slog_function_name = "shankar";

                console.log(slog_error_message);

                return res.status(500).json({
                    user_stat: 0,
                    message: "Employee list error"
                });
            }
        }
        else
        {
            return res.status(400).json({
                user_stat: 0,
                message: "Invalid key"
            });
        }
    }
    catch(err)
    {
        var slog_emp_id = emp_id;
        var slog_type = 'E';
        var slog_priority = 'I';
        var slog_error_message = "API main catch error::" + err;
        var slog_description = " ";
        var slog_application = "SALESMATIC";
        var slog_api_name = "shankar";
        var slog_key = "shankar";
        var slog_function_name = "shankar";

        console.log(slog_error_message);

        return res.status(500).json({
            user_stat: 0,
            message: "Server error"
        });
    }
});




app.listen(5000, function()
{
    console.log("server is running on port 5000");
});
