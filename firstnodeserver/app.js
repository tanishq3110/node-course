const http = require('http');


const server = http.createServer((req, res) => {
    console.log(req);
   
});
// server.listen(3000);
const port = 3000;
server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});