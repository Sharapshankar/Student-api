 function json_sec_validation(data)
{
    if (data == undefined || data == null)
    {
        throw new Error("Request body is empty");
    }

    if (!Array.isArray(data))
    {
        throw new Error("Request body must be an array");
    }

    if (data.length == 0)
    {
        throw new Error("Request body is empty");
    }

    if (typeof data[0] != 'object' || data[0] == null || Array.isArray(data[0]))
    {
        throw new Error("Invalid JSON request format");
    }

    return data;
}


function undefined_numeric(value)
{
    if (value == undefined || value == null || value == '')
    {
        return 0;
    }

    var number = Number(value);

    if (!Number.isFinite(number))
    {
        return 0;
    }

    return number;
}
function security_validation(value){
    if (value == undefined || value == null || value == ' '){
        return 0;
    }
    value = String(value).trim();
    return value;
}
function api_call_to_get_random_key()
{
    return Math.floor(Math.random() * 1000000);
}

module.exports = {
    json_sec_validation: json_sec_validation,
    undefined_numeric: undefined_numeric,
    security_validation: security_validation,
    api_call_to_get_random_key:api_call_to_get_random_key
};