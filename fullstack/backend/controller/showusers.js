const client = require('../dbconfig/mongoconfig');

async function showUsers(res) {
  await client.connect();
  const db = client.db("fullstackDB");
  const users = db.collection("admin");
  const allUsers = await users.find().toArray();

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(allUsers));
}

module.exports=showUsers;