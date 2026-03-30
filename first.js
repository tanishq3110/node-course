// console.log("hello from first.js");

const fs=require('fs');
fs.writeFile("output.txt", "hello everyone",(err) =>{
    if(err) console.log("error occurred");
    else console.log("file written successfully");
});


