const { ObjectId } = require('mongodb');
const client = require('../dbconfig/mongoconfig')

async function updateuser(res, data) {
    await client.connect();
    const db = client.db("fullstackDB");
    const users = db.collection("admin");
    const id= new ObjectId(data._id);
    delete data._id;
    const updateUser=await users.updateOne({_id:id},{$set:data})
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify({success:true,message:"updated"}));
    console.log(updateUser)
}

module.exports=updateuser;