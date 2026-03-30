const express =require("express");
const bodyParser = require("body-parser");   



const app = express();

app.use((req,res,next) => {
     console.log("first  dummy middleware" , req.url , req.method);
     next();
});

app.use((req,res,next) => {
     console.log("second dummy middleware" , req.url , req.method);
     next();
});

// app.use((req,res,next) => {
//      console.log("third dummy middleware" , req.url , req.method);
//      res.send("<p> hello from express js</p>");
// })

// app.use((req,res,next) => {
//      console.log("second dummy middleware" , req.url , req.method);
//      next();
// })

app.get("/", (req,res,next) => {
   console.log("in get / middleware",  req.url , req.method);
   res.send("<h1> hello from express js get </h1>");
});

app.use(bodyParser.urlencoded());

app.post("/contactus", (req,res,next) => {
   console.log("in post /contactus middleware",  req.url , req.method, req.body);
   res.send("<h1> thank you for your details  </h1>");
});




const port = 3000;
app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});