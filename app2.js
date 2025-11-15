const http = require('http')
const fs = require('fs')
const queryString=require('querystring')
const { json } = require('stream/consumers')

http.createServer((req, res) => {
    fs.readFile("index.html", 'utf-8', (error, fileData) => {
        if (error) {
            res.writeHead(500, { "content-type": "text/plane" })
            res.write("something wrong")
            res.end();
        }
        else if (fileData) {
            res.writeHead(200, { "content-type": "text/html" })
            if (req.url === '/') {
                res.write(fileData)
                res.end();
            }
        
        else if (req.url === '/check') {
            const body=[];
            req.on('data',(chunk)=>{
                body.push(chunk).toString();
            })
            req.on('end',()=>{
                const rowData=Buffer.concat(body).toString()
               const finaldata=queryString.parse(rowData)
               const readableData=JSON.stringify(finaldata)
               fs.writeFileSync("FormData.json",readableData)
               console.log(readableData);
            })
        }
            res.end();
        }
    })

}).listen(3000)