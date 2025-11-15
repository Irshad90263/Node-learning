const http = require('http')
const querystring = require('querystring')
const port = 8000;
const nodemailer = require('nodemailer')
 let useremail="";
 let url = "https://images.unsplash.com/photo-1762810602195-599ea70234f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNHx8fGVufDB8fHx8fA%3D%3D"

const server = http.createServer((req,res)=>{
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }
  
    else if(req.url==='/' && req.method==='POST'){
        
        let body = []
                req.on("data", (chunk) => body.push(chunk))
                req.on('end', () => {
                    let rawdata = Buffer.concat(body).toString()
                    let parsedata = JSON.parse(rawdata)
                    console.log(parsedata)
                    useremail=parsedata;
                    console.log(useremail)
                    res.end()
                })
    }
    else if(req.url==='/send'){
        let sender = nodemailer.createTransport({
            service:"gmail",
            auth:{
                user:"poyap760@gmail.com",
                pass:"wrrb qhhq vigp dimc"
            }
        })

        const mailContent = {
            from:"poyap760@gmail.com",
            to:useremail,
            subject:"test",
            text:'thanks for subscribing us '
        }
        sender.sendMail(mailContent,(err,info)=>{
            if(err){
                res.writeHead(500,{"content-type":"text/plain"})
                res.end('mail error')
            }
            else{
                res.writeHead(200,{"content-type":"text/plain"})
                res.end('send successfully')
            }
        })
    }
    else{
        res.end('hello')
    }
})

server.listen(port,()=>console.log('server is running on 8000'))