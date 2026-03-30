
const fs=require('fs');
 const requesthandler = ((req, res) => {
    console.log(req.url, req.method, );
    if (req.url === '/') {

            res.setHeader('Content-Type', 'text/html');
            res.write('<html>');
            res.write('<head><title>My First Page</title></head>');
            res.write('<body>');
            res.write('<form action="/submit" method="POST">');
            res.write('<input type="text" name="username" placeholder="Enter name" />');
            res.write('<button type="submit">Send</button>');
            res.write('</form>');
            res.write('</body>');
            res.write('</html>');
            return res.end();


    } else if (req.url.toLowerCase() === '/submit' && req.method === 'POST'){
           const body=[];

            req.on('data', chunk => {
                console.log(chunk);
                body.push(chunk);
            });

            req.on('end' , () =>{
                const parsedBody = Buffer.concat (body).toString(); 
                console.log(parsedBody);
                const params = new URLSearchParams(parsedBody);
                // const jsbody={};
                // for(const [key, value] of params.entries()){
                //     jsbody[key]=value;
                // }
                const jsbody = Object.fromEntries(params.entries()); 
                console.log(jsbody);
                fs.writeFile('user.txt', JSON.stringify(jsbody), error => {
                    console.log('File written successfully');

                     res.statusCode = 302;
                     res.setHeader('Location', '/');
                     return res.end();

                });
            });

            
           
    } else{

            res.setHeader('Content-Type', 'text/html');
            res.write('<html>');
            res.write('<head><title>My First Page</title></head>');
            res.write('<body><h1>Hello from my  is Node.js server!</h1></body>');
            res.write('</html>');
            res.end();

          }
});


module.exports = requesthandler;
// server.listen(3000);