const http=require('http');
const fs=require('fs');

http.createServer((req,res)=>{
    fs.writeFile('newfile.txt','this is new file created by nodeserver',(e,d)=>{
        console.log(d);
        console.log(e);
        
        if(e){
            res.write('error while creating new file')
            res.end()
        }
        else{
            // res.write('flie created succesfully');
            res.writeHead(200,{'content-type':'text/plain'});
            res.write("hi");
            res.end();
        }
    })
}).listen(3000);