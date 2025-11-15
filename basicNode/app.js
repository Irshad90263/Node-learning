// Create Server using HTTP

const http = require('http')
const fs=require('fs')

http.createServer((req,res) => {
  fs.readFile("data.json","utf-8",(err,data)=>{
    if(err){
      res.writeHead(500,{"content-type":"text-plain"});
      res.write("Error")
      res.end()
    }
    else{
      res.writeHead(200,{"content-type":"text/json"});
      res.write(data)
      res.end()
    }
  })
  // res.writeHead(200,{"content-type":"text/html"}) 
  // res.write("<h3>Hellow From Abhay Vishwakarma write method</h3>")
  // res.end()  
}).listen(3000)

module.exports=fs;








// nodemon => bar bar server run nhi krna pdega automatic chalta rhega 