export async function GET(req, res) {


    // Make a note we are on

    // the api. This goes to the console.

    console.log("in the api page")




    // =================================================

    const { MongoClient } = require('mongodb');



    const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';

    const client = new MongoClient(url);





    const dbName = 'mcdapp'; // database name



    await client.connect();

    console.log('Connected successfully to server');

    const db = client.db(dbName);

    const collection = db.collection('getProducts'); // collection name





    const findResult = await collection.find({}).toArray();

    console.log('Found documents =>', findResult);







    //==========================================================











    // at the end of the process we need to send something back.

    return Response.json(findResult)

}

