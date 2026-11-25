var common = require('./common');

var security_validation = common.security_validation;
var undefined_numeric = common.undefined_numeric;
var comp_id = undefined_numeric("50");
var emp_id =  undefined_numeric(undefined);
var  age  = undefined_numeric("qwe");
var route_name = security_validation("CHENNAI");

 console.log(comp_id);
 console.log(emp_id);
 console.log(age);
 console.log(route_name);