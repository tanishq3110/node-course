const express =require("express");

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

app.get("/contactus", (req,res,next) => {
   console.log("in get / middleware",  req.url , req.method);
   res.send("<h1> please give your details here  </h1>");
});




const port = 3000;
app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});