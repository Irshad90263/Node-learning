const {MongoClient}=require('mongodb');

const dataBase = new MongoClient('mongodb://localhost:27017/');

async function run(){
    await dataBase.connect();
    // const db = dataBase.db('testDB');
    // const user = db.collection('users');
    // const allusers= await user.insertMany([{"name":"abhay ansari","age":56},{"name":"abhay ansari","age":25},{"name":"abhay ansari","age":25},{"name":"abhay ansari","age":49},{"name":"abhay ansari","age":35}]);

    // const alluserASarray= await user.find().toArray();
    // console.log(alluserASarray);
    
    const db =await dataBase.db().admin().listDatabases();
    console.log(db);
    
}
 
run();