 const http = require('http');
 const testing = require('./syntax');


 const server = http.createServer((req, res) => {
       console.log(req);
         testing();  
 });


 const port = 3000;
server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});