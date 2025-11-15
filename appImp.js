const { MongoClient } = require("mongodb");
const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const client = new MongoClient('mongodb://localhost:27017');

async function InsertUser(formData){
    await client.connect();
    const db = client.db('databaseForImp');
    const users = db.collection('users');
    await users.insertOne(formData);
}

async function showData(res){
    await client.connect();
    const db = client.db('databaseForImp');
    const users = db.collection('users');
    const allUsers =await users.find().toArray();

    res.writeHead(200,{"Content-Type":"text/json"});
    res.end(JSON.stringify(allUsers));
}

const server = http.createServer((req,res)=>{
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Origin","*");

    if(req.method==='OPTIONS'){
        res.writeHead(200)
        res.end();
        return
    }

    if(req.url==='/save' && req.method==='POST'){
        let body = []
                req.on("data", (chunk) => body.push(chunk))
                req.on('end', () => {
                    let rawdata = Buffer.concat(body).toString()
                    let readableData = JSON.parse(rawdata)
                    console.log(readableData);
                    InsertUser(readableData);

                    res.writeHead(200, {"content-type": "text/html"});
                    res.end('<h3>Data Saved Successfully. </h3>')
                })
    }
    else if(req.url==='/show'){
        showData(res);
    }
    else{
        res.writeHead(404, {"content-type":"text/html"});
        res.end('<h3>Page Not Found.<h3/>')
    }
}).listen(3001);
