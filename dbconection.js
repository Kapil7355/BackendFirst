const { MongoClient } = require('mongodb');
let url='mongodb://localhost:27017';//database url
let client =new MongoClient(url);

dbconection =async()=>{

    await client.connect();
    console.log('connected to database');
    const db =client.db('productsdb');//database name
    return db;
}
module.exports=dbconection;