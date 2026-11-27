app.post('/order_master_api', function(req, res)
{
    try
    {
        var key = req.body.key;

        if (key == 'total_amount')
        {
            try
            {
                var comp_id = req.body.comp_id;

                var sql = `SELECT c.comp_id, c.comp_name, o.order_date, p.product_id, p.product_name, SUM(p.product_price) AS total_amount FROM company c JOIN outlet_order_details o ON c.comp_id = o.comp_id JOIN product p ON o.product_id = p.product_id WHERE c.comp_id = '`+comp_id+`' GROUP BY c.comp_id, c.comp_name, o.order_date, p.product_id, p.product_name`;

                ps_sql.query(sql, function(err, result)
                {
                    if (err)
                    {
                        console.log("Total Amount Query Error::" + err);
                        return res.json({
                            user_stat: 0,
                            message: "Total amount query failed"
                        });
                    }
                    else
                    {
                        return res.json({
                            user_stat: 1,
                            message: "Total amount list",
                            data: result.rows
                        });
                    }
                });
            }
            catch(err)
            {
                console.log("Total Amount Catch::" + err);
                return res.status(500).json({
                    user_stat: 0,
                    message: "Total amount server error"
                });
            }
        }

        else if (key == 'product_list')
        {
            try
            {
                var comp_id = req.body.comp_id;
                var product_id = req.body.product_id;

                var sql = `SELECT c.comp_id, c.comp_name, d.dis_id, p.product_id, p.product_name, o.order_date FROM company c JOIN distributors d ON c.comp_id = d.comp_id JOIN product p ON c.comp_id = p.comp_id JOIN outlet_order_details o ON o.product_id = p.product_id WHERE c.comp_id = '`+comp_id+`' AND p.product_id = '`+product_id+`' GROUP BY c.comp_id, c.comp_name, d.dis_id, p.product_id, p.product_name, o.order_date`;

                ps_sql.query(sql, function(err, result)
                {
                    if (err)
                    {
                        console.log("Product List Query Error::" + err);
                        return res.json({
                            user_stat: 0,
                            message: "Product list query failed"
                        });
                    }
                    else
                    {
                        return res.json({
                            user_stat: 1,
                            message: "Product list",
                            data: result.rows
                        });
                    }
                });
            }
            catch(err)
            {
                console.log("Product List Catch::" + err);
                return res.status(500).json({
                    user_stat: 0,
                    message: "Product list server error"
                });
            }
        }

        else if (key == 'date_filter')
        {
            try
            {
                var from_date = req.body.from_date;
                var to_date = req.body.to_date;

                var sql = `SELECT c.comp_id, c.comp_name, d.dis_id, p.product_id, p.product_name, o.order_date FROM company c JOIN distributors d ON c.comp_id = d.comp_id JOIN product p ON c.comp_id = p.comp_id JOIN outlet_order_details o ON o.product_id = p.product_id WHERE o.order_date BETWEEN '`+from_date+`' AND '`+to_date+`' GROUP BY c.comp_id, c.comp_name, d.dis_id, p.product_id, p.product_name, o.order_date`;

                ps_sql.query(sql, function(err, result)
                {
                    if (err)
                    {
                        console.log("Date Filter Query Error::" + err);
                        return res.json({
                            user_stat: 0,
                            message: "Date filter query failed"
                        });
                    }
                    else
                    {
                        return res.json({
                            user_stat: 1,
                            message: "Date filter list",
                            data: result.rows
                        });
                    }
                });
            }
            catch(err)
            {
                console.log("Date Filter Catch::" + err);
                return res.status(500).json({
                    user_stat: 0,
                    message: "Date filter server error"
                });
            }
        }
        else if (key == 'alter_table')
            {
                try
                {
                    var sql = `ALTER TABLE outlet_order_details ADD COLUMN status VARCHAR(50)`;
            
                    ps_sql.query(sql, function(err, result)
                    {
                        if (err)
                        {
                            console.log("Alter Table Query Error::" + err);
            
                            return res.statu(500).json({
                                user_stat: 0,
                                message: "Status column adding failed"
                            });
                        }
                        else
                        {
                            return res.status(200).json({
                                user_stat: 1,
                                message: "Status column added successfully"
                            });
                        }
                    });
                }
                catch(err)
                {
                    console.log("Alter Table Catch::" + err);
            
                    return res.status(500).json({
                        user_stat: 0,
                        message: "Alter table server error"
                    });
                }
        }
        else if (key == 'update_status')
                {
                    try
                    {
                        var order_list = req.body.order_list;
                
                        var count = 0;
                        var update_data = [];
                
                        for (var i = 0; i < order_list.length; i++)
                        {
                            var order_id = order_list[i].order_id;
                            var status = order_list[i].status;
                
                            var sql = `update outlet_order_details set status = '`+status+`' where order_id = '`+order_id+`'`;
                
                            ps_sql.query(sql, function(err, result)
                            {
                                if (err)
                                {
                                    console.log("Update Status Query Error::" + err);
                
                                    count++;
                
                                    update_data.push({
                                        user_stat: 0,
                                        message: "Status update failed",
                                        error: err.message
                                    });
                                }
                                else
                                {
                                    console.log("Status Updated Successfully");
                
                                    update_data.push({
                                        user_stat: 1,
                                        message: "Status Updated Successfully",
                                        data: result.rows
                                    });
                
                                    count++;
                                }
                
                                if (count == order_list.length)
                                {
                                    return res.json({
                                        user_stat: 1,
                                        message: "Status update completed",
                                        data: update_data
                                    });
                                }
                            });
                        }
                    }
                    catch(err)
                    {
                        console.log("Update Status Catch::" + err);
                
                        return res.status(500).json({
                            user_stat: 0,
                            message: "Update status server error"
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
        console.log("Main API Catch::" + err);
        return res.status(500).json({
            user_stat: 0,
            message: "Server error"
        });
    }
});