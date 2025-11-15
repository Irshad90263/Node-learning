const client = require('../dbconfig/mongoconfig')

async function insertuser(formdata) {
    await client.connect();
    const db = client.db('fullstackDB');
    const admin = db.collection('admin');
    await admin.insertOne(formdata);
}

module.exports=insertuser;