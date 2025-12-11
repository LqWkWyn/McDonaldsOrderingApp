export async function GET(req, res) {

    console.log("getting products from database")

    const { MongoClient } = require('mongodb');
    const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';
    const client = new MongoClient(url);

    const dbName = 'mcdapp';

    await client.connect();
    console.log('Connected to database');
    const db = client.db(dbName);
    const collection = db.collection('getProducts');

    const findResult = await collection.find({}).toArray();
    console.log('Found products:', findResult.length);

    await client.close();

    return Response.json(findResult)
}

