const http = require('http')
const fs = require('fs')
const querystring = require('querystring')

http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { "content-type": "text/html" })
    res.write("<a href='/signup'>Signup Here</a><br/><br/>")
    res.write("<a href='/login'>Login Here</a>")
    res.end()
  }
  else if (req.url === '/signup') {
    res.writeHead(200, { "content-type": "text/html" })
    fs.readFile("index.html", "utf-8", (e, d) => {
      if (e) {
        console.log("error");
        res.end("File not found");
        return;
      }
      res.write(d)
      res.end()
    })
  }
  else if (req.url === "/login") {
    res.writeHead(200, { "content-type": "text/html" })
    fs.readFile("login.html", "utf-8", (e, d) => {
      if (e) {
        console.log("error");
        res.end("File not found");
        return;
      }
      res.write(d)
      res.end()
    })
  }
  else if (req.url === '/save') {
    let body = []
    req.on("data", (chunk) => body.push(chunk))
    req.on('end', () => {
      let rawdata = Buffer.concat(body).toString()
      let readableData = querystring.parse(rawdata)
      let finaldata = JSON.stringify(readableData)
      fs.appendFile("app6.json", `\n${finaldata}`, (e) => {
        if (e) {
          console.log("Error");
          return
        }
        else {
          res.write("file saved");
        }
      });
      res.end()
    })
  }
  // else if (req.url === '/read') {
  //   fs.readFile("app6.json", "utf-8", (e, d) => {
  //     if (e) {
  //       console.log("error");
  //       return
  //     }
  //     res.writeHead(200, { "content-type": "text/json" })
  //     const data = JSON.parse(d)
  //     // console.log(data.email);
  //     res.write(data.email)
  //     res.end()
  //   })
  // }
  else if (req.url === '/check') {
    let formData = []
    req.on("data", (chunk) => formData.push(chunk))
    req.on('end', () => {
      let rawdata = Buffer.concat(formData).toString()
      let readableData = querystring.parse(rawdata)
      let finaldata = JSON.stringify(readableData)
      // console.log(readableData.email);
      // console.log(readableData.password);

      fs.readFile("app6.json", "utf-8", (e, d) => {
        if (e) {
          console.log("error");
          return
        }
        // res.writeHead(200, { "content-type": "text/json" })
        const data = JSON.parse(d)
        // console.log(data.email);

        const userUsername = data.usename
        const userEmail = data.email
        const userPassword = data.password

        if (userEmail === readableData.email && userPassword === readableData.password) {
          res.writeHead(200, { "content-type": "text/html" })
          res.write(`<h1>Welcome Back, <mark>${userUsername}!</mark></h1>`)
          res.end()
        }
        else {
          res.writeHead(500, { "content-type": "text/html" })
          res.write("<h1>Email or Password is wrong</h1>")
          res.end()
        }
      })
    })


  }
}).listen(3001)
