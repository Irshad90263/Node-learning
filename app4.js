const http = require('http');
const fs = require('fs');
const querystring = require('querystring');
const { buffer, json } = require('stream/consumers');

http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { "content-type": "text/html" });
        res.write('<a href="/signup">signup</a><br/><br/>');
        res.write('<a href="/login">login</a>');
        res.end();
    }
    else if (req.url === '/signup') {
        fs.readFile("index.html", 'utf-8', (e, d) => {
            if (e) {
                res.write("error");
                console.log('error');
                return
            }
            res.write(d)
            res.end();
        })
    }
    else if (req.url === '/login') {
        fs.readFile("login.html", 'utf-8', (e, d) => {
            if (e) {
                res.write("error");
                console.log('error');
                return
            }
            res.write(d)
            res.end();
        })
    }
    else if (req.url === '/save') {
        let body = []
        req.on("data", (chunk) => body.push(chunk))
        req.on('end', () => {
            let rawdata = Buffer.concat(body).toString()
            let readableData = querystring.parse(rawdata)
            console.log(readableData);
            let finaldata = JSON.stringify(readableData);
            fs.writeFile('SignupData.json', finaldata, e => {
                if (e) {
                    console.log(e);
                    return
                }
            })
            res.end();
        })
    }

    else if (req.url === '/read') {
        fs.readFile('SignupData.json', (e, d) => {
            if (e) {
                console.log('error');
                return;
            }
            let objData = JSON.parse(d);
            res.write(objData.email);

            res.end();
        })
    }
    else if (req.url === '/check') {
        let body = [];
        req.on('data', chunks => body.push(chunks));
        req.on('end', () => {
            let rawdata = Buffer.concat(body).toString();
            let readableData = querystring.parse(rawdata);
            let finaldata = JSON.stringify(readableData);
            // let objFinalData = JSON.parse(finaldata);
            fs.readFile('SignupData.json', (e, d) => {
                if (e) {
                    console.log('error');
                    return
                }
                let user = JSON.parse(d);

                if (user.email !== finaldata.email && user.pass !== finaldata.pass) {
                    res.write('email or password invalid')
                    return;
                }
                else {
                    res.writeHead(200, { "content-type": "text/plain" });
                    res.write('Login succesfully');
                    res.end();
                }
            })
        })
    }

}).listen(3000);