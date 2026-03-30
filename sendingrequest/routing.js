const http = require('http');
const fs=require('fs');

const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers);
    if (req.url === '/') {

          res.setHeader('Content-Type', 'text/html');
            res.write('<html>');
            res.write('<head><title>My First Page</title></head>');
            res.write('<body><h1>welcome!</h1></body>');
            res.write('</html>');
            return res.end();

    } else if (req.url === '/about'){

            res.setHeader('Content-Type', 'text/html');
            res.write('<html>');
            res.write('<head><title>My First Page</title></head>');
            res.write('<body><h1>about!</h1></body>');
            res.write('</html>');
            return res.end();

    } else{

            res.setHeader('Content-Type', 'text/html');
            res.write('<html>');
            res.write('<head><title>My First Page</title></head>');
            res.write('<body><h1>Hello from my Node.js server!</h1></body>');
            res.write('</html>');
            res.end();

          }
});
// server.listen(3000);
const port = 3000;
server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});