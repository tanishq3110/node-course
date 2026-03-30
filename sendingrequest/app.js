 http = require('http');
const userrequesthandler = require('./user');
 const server = http.createServer(userrequesthandler);


 const port = 3000;
server.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});