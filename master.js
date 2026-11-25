
var express = require('express');
var app = express();
var ps_sql = require('./db');
var common = require('./common');
var moment = require('moment');

app.use(express.json());

app.post('/shankar', function(req, res)
{
    var comp_id = 0;
    var api_call_unique_key = '';

    try
    {

        req.body = common.json_sec_validation(req.body);
        comp_id = common.undefined_numeric(req.body[0].comp_id);
        var emp_id = common.undefined_numeric(req.body[0].emp_id);
        var random_no =common.api_call_to_get_random_key();
        var current_date_time_ms = moment().format('YYYY-MM-DD_HH:mm:ss:ssssss');
        var api_call_unique_key = current_date_time_ms + '_' + random_no;

        var slog_comp_id = comp_id;
        var slog_type = 'S';
        var slog_priority = '0';
        var slog_error_message = "API Start Request";
        var slog_description = " ";
        var slog_application = "SALESMATIC";
        var slog_api_name = "shankar";
        var slog_key = common.security_validation(req.body[0].key);
        var slog_function_name = "shankar";

        console.log("API Start Log:", {
            comp_id: comp_id,
            slog_type: slog_type,
            slog_priority: slog_priority,
            slog_error_message: slog_error_message,
            slog_description: slog_description,
            slog_application: slog_application,
            slog_api_name: slog_api_name,
            slog_key: slog_key,
            slog_function_name: slog_function_name,
            current_date_time_ms: current_date_time_ms,
            api_call_unique_key: api_call_unique_key
        });


if (slog_key == 'list1')
        {
            try
            {
                var sql = `select
                            e.emp_id,
                            e.emp_name,
                            e.dis_id,
                            d.dis_name,
                            sum(o.price*o.quantity) as total_quantity
                            FROM employee e
                            join distributors d
                            on d.dis_id = e.dis_id
                            join outlet_order_details o
                            on o.emp_id = e.emp_id
                            group by
                            e.emp_id,
                            e.emp_name,
                            e.dis_id,
                            d.dis_name
                            order by e.emp_name desc`;

                ps_sql.query(sql, function(err, result)
                {
                    try
                    {
                        if (err)
                        {
                            
                            console.log("Employee list query error:", err);

                            var response_message = {
                                user_stat: 0,
                                message: "Employee list query failed",
                                data: []
                            };

                            return res.send(response_message);
                        }

                        


                        if (result.rows.length > 0)
                        {
                            var response_message = {
                                user_stat: 1,
                                message: "employee list",
                                data: result.rows
                            };
                        }
                        else
                        {
                            var response_message = {
                                user_stat: 0,
                                message: "employee list not found",
                                data: []
                            };
                        }

                        console.log("Employee list response:", response_message);

                        return res.send(response_message);

                    }
                    catch (err)
                    {
                        
                        console.log("Employee list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: "Employee list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
                });
            }
            catch (err)
            {
                

                console.log("Employee list catch error2:", err);

                var response_message = {
                    user_stat: 0,
                    message: "Employee list catch error",
                    data: []
                };

                return res.send(response_message);
            }
        }

        else if (slog_key == 'add')
        {
            try
            {
                
                var dis_id = common.undefined_numeric(req.body[0].dis_id);
                var dis_name = common.security_validation(req.body[0].dis_name);
                var dis_name_low = dis_name.replace(/\s+/g, '').toLowerCase();
                var dis_address = common.security_validation(req.body[0].dis_address);
                var dis_phone = common.security_validation(req.body[0].dis_phone);

                
                if (comp_id == 0 || dis_id == 0)
                {
                    return res.status(400).json({
                        message: 'Company ID and Distributor ID are required',
            
                    });
                }

                if (dis_name == '' || dis_address == '' || dis_phone == '')
                {
                    return res.status(400).json({
                        message: 'Please enter all distributor details',
                        
                    });
                }

                if (dis_phone.length > 10)
                {
                    return res.status(400).json({
                        message: 'Phone number should not exceed 10 digits',
                        
                    });
                }   
                var sql1 = `
                    Select*
                    from distributors
                    where comp_id = $1
                    and dis_id = $2
                    and lower(REPLACE(dis_name, ' ', '')) = $3`;

                ps_sql.query(sql1, [comp_id, dis_id, dis_name_low], function(err, result)
                {
                    try
                    {
                        if (err)
                        {
                            console.log('Distributor duplicate check error:', err);

                            return res.status(500).json({
                                user_stat: 0,
                                message: 'Distributor list query failed',
                                data: []
                            });
                        }

                        if (result.rows.length > 0)
                        {
                            return res.status(200).json({
                                user_stat: 0,
                                message: 'Distributor Master Already Exists',
                                data: []
                            });
                        }
                        else
                        {
                            var sql = `
                                insert into distributors
                                (
                                    comp_id,
                                    dis_address,
                                    dis_name,
                                    dis_phone,
                                    dis_id
                                )
                                values ($1, $2, $3, $4, $5)`;

                            ps_sql.query(
                                sql,
                                [comp_id, dis_address, dis_name, dis_phone, dis_id],
                                function(err, result)
                                {
                                    try
                                    {
                                        if (err)
                                        {
                                            console.log('Distributor insert error:', err);

                                            return res.status(500).json({
                                                user_stat: 0,
                                                message: 'Distributor insert failed',
                                                data: []
                                            });
                                        }
                                        else
                                        {
                                            return res.status(201).json({
                                                user_stat: 1,
                                                message: 'Distributor Master Added Successfully'
                                            });
                                        }
                                    }
                                    catch (err)
                                    {
                                        console.log('database catch error:', err);

                                        return res.status(500).json({
                                            user_stat: 0,
                                            message: 'database error failed',
                                            data: []
                                        });
                                    }
                                }
                            );
                        }
                    }
                    catch (err)
                    {
                        console.log('Duplicate check  error:', err);

                        return res.status(500).json({
                            user_stat: 0,
                            message: 'Duplicate check failed',
                            data: []
                        });
                    }
                });
            }
            catch (err)
            {
                console.log('Distributor add error:', err);

                return res.status(500).json({
                    user_stat: 0,
                    message: 'Distributor add failed',
                    error: err.message
                });
            }
        }
        else if (slog_key == 'list')
        {
            try
            {
                var sql = `select e.emp_id,e.emp_name,e.dis_id,d.dis_name,oo.outlet_name,sum(o.quantity) as total_quantity
                            FROM employee e                           
                            join distributors d                           
                            on d.dis_id = e.dis_id                            
                            join outlet oo                            
                            on d.dis_id = oo.dis_id                            
                            join outlet_order_details o                           
                            on o.emp_id = e.emp_id                           
                            group by e.emp_id,e.emp_name,e.dis_id,d.dis_name,oo.outlet_name
                            order by e.emp_name asc;`;

                ps_sql.query(sql, function(err, result)
                {
                    try
                    {
                        if (err)
                        {
                            

                            console.log("Employee list query error:", err);

                            var response_message = {
                                user_stat: 0,
                                message: "Employee list query failed",
                                data: []
                            };

                            return res.send(response_message);
                        }

                        


                        if (result.rows.length > 0)
                        {
                            var response_message = {
                                user_stat: 1,
                                message: "employee list",
                                data: result.rows
                            };
                        }
                        else
                        {
                            var response_message = {
                                user_stat: 0,
                                message: "employee list not found",
                                data: []
                            };
                        }

                        console.log("Employee list response:", response_message);

                        return res.send(response_message);

                    }
                    catch (err)
                    {
                        

                        console.log("Employee list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: "Employee list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
                });
            }
            catch (err)
            {
                
                console.log("Employee list catch error2:", err);

                var response_message = {
                    user_stat: 0,
                    message: "Employee list catch error",
                    data: []
                };

                return res.send(response_message);
            }
        }
        else if(slog_key == 'view'){
            try{
                var sql = ` SELECT
                                c.comp_name,
                                c.comp_id,
                                COALESCE(d.dis_name, 'No distributors') AS distributors_name,
                                COALESCE(e.emp_name, 'No employee') AS employee_name,
                                COALESCE(o.outlet_name, 'No outlet') AS outlet_name,
                                COALESCE(p.product_name, 'No product') AS product_name,
                                COUNT(DISTINCT od.order_id) AS total_orders,
                                COALESCE(SUM(od.quantity), 0) AS total_quantity,
                                COALESCE(SUM(od.quantity *COALESCE(NULLIF(od.price, 0), p.product_price, 0)), 0) AS total_sales,
                                COALESCE(ROUND(SUM(od.quantity *COALESCE(NULLIF(od.price, 0), p.product_price, 0)) / NULLIF(SUM(od.quantity), 0),2), 0) AS average_selling_price,
                                CASE
                                    WHEN SUM(od.quantity) IS NULL THEN 'No Sales'
                                    WHEN SUM(od.quantity) = 0 THEN 'No Sales'
                                    WHEN SUM(od.quantity *COALESCE(NULLIF(od.price, 0), p.product_price, 0)) >= 3000 THEN 'High Sales'
                                    WHEN SUM(od.quantity *COALESCE(NULLIF(od.price, 0), p.product_price, 0)) >= 1000 THEN 'Medium Sales'
                                    ELSE 'Low Sales'
                                END AS sales_category
                            FROM company c
                            LEFT JOIN distributors d
                            ON c.comp_id = d.comp_id
                            LEFT JOIN employee e
                            ON d.dis_id = e.dis_id
                            LEFT JOIN outlet o
                            ON d.dis_id = o.dis_id
                            AND c.comp_id = o.comp_id
                            LEFT JOIN product p
                            ON c.comp_id = p.comp_id
                            LEFT JOIN outlet_order_details od
                            ON c.comp_id = od.comp_id
                            AND d.dis_id = od.dis_id
                            AND e.emp_id = od.emp_id
                            AND p.product_id = od.product_id
                            AND o.outlet_id = od.outlet_id
                            GROUP BY
                                c.comp_id,
                                c.comp_name,
                                d.dis_name,
                                p.product_name,
                                e.emp_name,
                                o.outlet_name
                            ORDER BY total_sales DESC
                            limit 13;
                            `
                            ps_sql.query(sql,function(err,result){
                                try{
                                    if (err)
                        {
                            
                            console.log(" list query error:", err);

                            return res.send( {
                                user_stat: 0,
                                message: " list query failed",
                                data: []
                            });

                            
                        }


                        if (result.rows.length > 0)
                        {
                            var response_message = {
                                user_stat: 1,
                                message: "View data successfully",
                                data: result.rows
                            };

                            console.log("Employee list response:", response_message);

                            return res.send(response_message);
                        }
                        else
                        {
                            return res.send({
                                user_stat: 0,
                                message: "No data found",
                                data: []
                            });
                        }
                                }
                    catch (err)
                    {
                        

                        console.log(" list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: " list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
                });
            }
            catch (err)
            {
                

                console.log(" list catch error2:", err);

                var response_message = {
                    user_stat: 0,
                    message: " list catch error",
                    data: []
                };

                return res.send(response_message);
            }
        }
        else if(slog_key=='view1'){
            try{
                var sql = `select c.comp_id,c.comp_name,count(DISTINCT ood.order_id)as total_order
                            from company c
                            left join outlet_order_details ood
                            on c.comp_id = ood.comp_id
                            group by c.comp_id,c.comp_name
                            order by total_order desc;`
                ps_sql.query(sql,function(err,result){
                    if(err){
                        console.log('query error',err);
                        var response ={
                            user_stat : 0,
                            message:'query list error',
                            data:[]
                        };
                        return res.send(response);
                    }
                    if(result.rows.length>0){
                        var response = {
                            user_stat : 1,
                            message:'view1 data successfully',
                            data:result.rows
                        };
                        console.log('order list',response);
                        return res.send(response);
                    }
                    else
                        {
                            return res.send({
                                user_stat: 0,
                                message: "No data found",
                                data: []
                            });
                        }
                                }
                            )
                            }
                    catch (err)
                    {
                        

                        console.log(" list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: " list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
                }
        else if(slog_key=='update')
            try{ 
                // var i;
                // for(i=1;i<=120;i++){
                //     var sql = `update employee set emp_salary=emp_salary+1000
                //                 where emp_id between 1 andd 120
                //                 returning emp_id,emp_salary;`
                
                var sql = `with update_data as(update employee set emp_salary=emp_salary+(emp_id*1000)
                            where emp_id between 1 and 120
                            returning emp_id,emp_salary
                )select *from update_data
                order by emp_id,emp_salary asc;`
                // ps_sql.query(sql,[i],function(err,result){
                ps_sql.query(sql,function(err,result){
                    if(err){
                        console.log('query error',err);
                        var response ={
                            user_stat : 0,
                            message:'query list error',
                            data:[]
                        };
                        return res.send(response);
                    }
                    if(result.rows.length>0){
                        var response = {
                            user_stat : 1,
                            message:'update data successfully',
                            data:result.rows
                        };
                        console.log('order list',response);
                        return res.send(response);
                    }
                    else
                        {
                            return res.send({
                                user_stat: 0,
                                message: "No data found",
                                data: []
                            });
                        }
                                }
                            )
                            }
                        
                    catch (err)
                    {
                        

                        console.log(" list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: " list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
                    else if(slog_key=='order')
                        try{
                        var sql= `select d.dis_name,d.dis_id,count(o.order_id)as total_order,
                                    case
                                        when count(o.order_id)=0 Then 'no order'
                                        when count(o.order_id)>=10 then 'average order'
                                        when count(o.order_id)>=15 then 'high order'
                                        else 'new_order'
                                    end as distributor_orders
                                    from distributors d
                                    left join outlet_order_details o
                                    on d.dis_id = o.dis_id
                                    group by d.dis_id,d.dis_name;`

                    ps_sql.query(sql,function(err,result){
                        if(err){
                        console.log('query error',err);
                        var response ={
                            user_stat : 0,
                            message:'query list error',
                            data:[]
                        };
                        return res.send(response);
                    }
                    if(result.rows.length>0){
                        var response = {
                            user_stat : 1,
                            message:'update data successfully',
                            data:result.rows
                        };
                        console.log('order list',response);
                        return res.send(response);
                    }
                    else
                        {
                            return res.send({
                                user_stat: 0,
                                message: "No data found",
                                data: []
                            });
                        }
                                }
                            )
                        }
                        
                    catch (err)
                    {
                        

                        console.log(" list catch error1:", err);

                        var response_message = {
                            user_stat: 0,
                            message: " list catch error",
                            data: []
                        };

                        return res.send(response_message);
                    }
            
        else
        {
            return res.status(400).json({
                user_stat: 0,
                message: 'Invalid key',
                data: []
            });
        }
}
    catch (err)
    {
        console.log(' database error:', err);

        return res.status(500).json({
            user_stat: 0,
            message: 'database failed',
            error: err.message
        });
    }
});


app.listen(8000, function()
{
    console.log('Server is running on port 8000');
});