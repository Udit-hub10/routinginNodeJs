const http = require('http');
const fs = require('fs');

const app = http.createServer((req,res) =>{
        
    if(req.url=== '/' || req.url === '/home'){
        fs.readFile('./pages/home.html',(err, data) => {
            res.writeHead(200,{'content-type': 'text/html'});
            return res.end(data);
        });
        
    }
        else if(req.url=== '/about'){
        fs.readFile('./pages/about.html',(err, data) => {
            res.writeHead(200,{'content-type': 'text/html'});
            return res.end(data);
        });
    
    }
    else if(req.url=== '/contact'){
        fs.readFile('./pages/contact.html',(err, data) => {
            res.writeHead(200,{'content-type': 'text/html'});
            return res.end(data);
        });
    }
    else if(req.url.startsWith('/css/')){
        fs.readFile('.' + req.url,(err,data) =>{
            res.writeHead(200,{'content-type':'text/css'});
            return res.end(data);
        })
    }
    else {
        fs.readFile('./pages/404.html',(err,data)=>{
            res.writeHead(404,{'content-type':'text/html'});
            return res.end(data);
        })
        
    }

})



const PORT = 3000;

app.listen(PORT, () =>{
    console.log(`Node server is up and running - http://localhost:${PORT}`);
    
})
