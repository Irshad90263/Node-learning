const http=require('http')

http.createServer((req,res)=>{
    // res.end('first api created.');

    // res.writeHead(200,{"content-type":"text/html"})
    // res.write("<h2>home page</h2>")
    
    if(req.url==='/'){
        res.writeHead(200,{"content-type":"text/html"})
    res.write("<h2>home page</h2>")
    }
    else if(req.url==='/login'){
        res.writeHead(200,{"content-type":"text/html"})
        res.write(`
            <form action="/check" method="POST">
            <h2>Login page</h2>
            <input type="email" placeholder="your email"/> <br/><br/>
            <input type="password" placeholder="your password"/> <br/><br/>
            <button type="submit">Login</button>
            </form>
            `)

    }
    else if(req.url==='/check'){
        res.writeHead(200,{"content-type":"text/html"})
        res.write(`
            <h2>wlecome back</h2>
            <a href="/" >home</a>
            `)

    }
    
    
    console.log("req is: ",req.url);
    res.end();
}).listen(6173)