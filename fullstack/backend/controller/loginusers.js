const client = require('../dbconfig/mongoconfig');

async function loginuser(res,data) {
  await client.connect();
  const db = client.db("fullstackDB");
  const users = db.collection("admin");
  const allUsers = await users.findOne({password:data.password});

  if(!allUsers){
    res.writeHead(404,{"content-type":"text/plain"})
    res.end('no user match create an acc first')
  }
  else{
    if(data.password==allUsers.password){
        res.end('success')
    }
  }
}



module.exports=loginuser;