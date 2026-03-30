

// external mdules
const express = require("express");

const userrequesthandler = require('./user');

const app =express();
app.use("/",(req,res,next) => {
    console.log("came in first middleware" , req.url , req.method);
    next(); 
});

app.use("/",(req,res,next) => {
    console.log("came in another middleware" , req.url , req.method);
    res.send("<p> hello from another middleware</p>");
    next(); 
});

app.use("/submit" , (req,res,next) => {
    console.log("came in second middleware" , req.url , req.method);
    res.send("<p> hello from express js</p>")
});



const port = 3000;
app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});