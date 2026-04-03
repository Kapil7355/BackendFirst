let express = require('express');
let server =express();
let dbconection =require('./dbconection');

let { ObjectId } = require('mongodb');


server.use(express.json());

server.get('/', async(req,res)=>{
    let mydb=await dbconection();
    let items =await mydb.collection('products');
    let data =await items.find().toArray();
    
    let resobj={
        status:200,
        message:'data fetched successfully',
        data:data
    }
    res.send(resobj);

})
server.post('/insert',async (req,res)=>{
    let {sName,sPrice} = req.body;
    let obj ={sName,sPrice}

    let mydb = await dbconection();
    let items =await  mydb.collection('products');
    let result =await items.insertOne(obj);
    let resobj={
        status:200,
        message:'data inserted successfully',
        result:result
    }
    res.send(resobj);
})
server.delete('/delete/:id',async (req,res)=>{
    let {id} = req.params;
    let mydb = await dbconection();
    let items =await  mydb.collection('products');

    let dlt=await items.deleteOne({_id:new ObjectId(id)});
    let resobj={
        status:200,
        message:'data deleted successfully',
        result:dlt
    }
    res.send(resobj);
})
server.put('/update/:id',async (req,res)=>{
    let id = req.params.id;
    let {sName,sPrice} = req.body;
    let obj ={};

    let mydb = await dbconection();
    let items =await  mydb.collection('products');

    if(sName!==undefined && sName!=='' && sName!==null){
        obj['sName']=sName;
    }
    if(sPrice!==undefined && sPrice!==''&& sPrice!==null){
        obj['sPrice']=sPrice;
    }

    let checkPrice= await items.findOne({sPrice:obj.sPrice});
    if(checkPrice){
        let resobj={
            status:400,
            message:'price already exists',
        }
        res.send(resobj);
        return;
    }
    
    let upd=await items.updateOne({_id:new ObjectId(id)},{$set:obj});
    let resobj={
        status:200,
        message:'data updated successfully',
        result:upd
    }
    res.send(resobj);
});

server.listen(3000,()=>{
    console.log('server is running on port 3000');
});
