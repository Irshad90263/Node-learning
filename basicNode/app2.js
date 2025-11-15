const http = require('http')
const { buffer } = require('stream/consumers')
const querystring = require('querystring')

http.createServer((req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "content-type": "text/html" })
    res.write("<h1>Home page</h1><br /> <a href='/login' >login</a>")
  }
  else if (req.url === "/login") {
    res.writeHead(200, { "content-type": "text/html" })
    res.write(`
      <center>
      <Form action="/check" method="POST">
      <h1>login</h1>
      <input type="text" placeholder="Enter name" /> <br /> <br />
      <input type="password" placeholder="Enter password" /> <br /> <br />
      <button>submit</button>
      </Form>
      </center>
      `)
  }
  else if (req.url === "/check") {
    let body=[]
    res.on('data',chunk=>body.push(chunk))
    res.on('end',()=>{
      console.log(body);
      const bfr=Buffer.concat(body).toString()
      const finaldata = querystring.parse(bfr)
      // const finaloutput = j
      console.log(finaldata);
    })
    res.writeHead(200, { "content-type": "text/html" });
    res.write("<h1>Welcome back</h1><br /><a href='/' >Logout</a>")
  }
  res.end()
}).listen(3000)