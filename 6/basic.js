let student = {
    "fname":"dipesh singh",
    "age" : 21
}
let data = JSON.stringify(student);
console.log(data);
console.log(typeof(data));
let data2  = JSON.parse(data);
console.log(typeof(data2));
console.log(data2);