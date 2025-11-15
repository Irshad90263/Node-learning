const http = require('http');
const fs = require('fs');
const querystring = require('querystring')

http.createServer((req, res) => {
  fs.readFile("index.html", "utf-8", (e, d) => {
    if (e) {
      res.writeHead(500, { "content-type": "text/html" })
      res.write("error")
      res.end()
    }
    else if (d) {
      res.writeHead(200, { "content-type": "text/html" })
      if(req.url === "/"){
        res.write(d)
      }
      else if(req.url === "/save"){
        const body = [];
        req.on('data',(chunk)=>{
          body.push(chunk).toString();
        })
        req.on('end',()=>{
          const rawData = Buffer.concat(body).toString();
          const finaldata = querystring.parse(rawData);
          const visibleData = JSON.stringify(finaldata)
          console.log(visibleData);
          fs.writeFileSync("user.json",visibleData);
        })
      }
      res.end()
    }
  })
}).listen(3000)