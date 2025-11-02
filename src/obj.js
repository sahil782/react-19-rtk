const obj = {};

function test(data){
    data.isAdmin = true;
    return Object.keys(data).length === 0;
}

test(obj);
console.log(obj);
