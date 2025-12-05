import { use } from 'react'

export async function GET(req, res) {


    // Make a note we are on

    // the api. This goes to the console.

    console.log("in the api page")



    // get the values

    // that were sent across to us.

    const { searchParams } = new URL(req.url)

    const username = searchParams.get('username')

    const pass = searchParams.get('pass')

    const tel = searchParams.get('tel')

    const pass2 = searchParams.get('pass2')

    const pass3 = searchParams.get('pass3')

    const acc_type = searchParams.get('acc_type')

    



    console.log(username);

    console.log(pass);

    console.log(acc_type);






    // database call goes here
    // =================================================

    const { MongoClient } = require('mongodb');


    const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';

    const client = new MongoClient(url);





    const dbName = 'mcdapp'; // database name


    await client.connect();

    console.log('Connected successfully to server');

    const db = client.db(dbName);

    const collection = db.collection('login'); // collection name



   const findResult = await collection.find({ username: username, pass: pass , acc_type: acc_type }).toArray();

    console.log('Found documents =>', findResult);


    let valid = false

    if(findResult.length >0 ){

        valid = true;

        console.log("login valid")
        
           

        //if{acc_type =="admin"}{
            //redirect to admin page
       // }
        //if{acc_type =="customer"}{


    } else {


        valid = false;

        console.log("login invalid")

    }



    //==========================================================


    // at the end of the process we need to send something back.

    return Response.json({ "data":"ok" })
    
        


}


