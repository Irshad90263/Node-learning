const client = require('../dbconfig/mongoconfig')
const { ObjectId } = require('mongodb');

async function deleteuser(res,data) {
    await client.connect();
    const db = client.db("fullstackDB");
    const users = db.collection("admin");
    const id= new ObjectId(data._id);
    await users.deleteOne({_id:id});
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify({success:true,message:"deleted"}));
}

 module.exports=deleteuser;