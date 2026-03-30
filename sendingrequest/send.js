const http = require('http');


const server = http.createServer((req, res) => {
    
    res.setHeader('Content-Type', 'text/html');
    res.write('<html>');
    res.write('<head><title>My First Page</title></head>');
    res.write('<body><h1>Hello from my Node.js server!</h1></body>');

    res.write('</html>');
    res.end();
   
});
// server.listen(3000);
const port = 3000;
server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});