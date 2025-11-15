const http = require('http')
const fs = require('fs')

http.createServer((req,res)=>{
  // fs.writeFile("app5.txt","hellow from abhay", (e,d)=>{
  //   if(e){
  //     console.log("error");
  //     res.end()
  //     return
  //   }
  //   else{
  //     console.log("File created");
  //     res.end()
  //   }
  // })
  if(req.url === "/"){
    fs.readFile("app5.txt","utf-8",(e,d)=>{
      res.writeHead(200,{"content-type":"text/plain"})
      if(d === ""){
        res.write("Empty")
        res.end()
        return
      }
      res.write(d)
      res.end()
    })
  }
}).listen(3000)