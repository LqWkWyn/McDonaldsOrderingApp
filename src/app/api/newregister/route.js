const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://root:<db_password>@cluster0.ncp09um.mongodb.net/?appName=Cluster0";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);

export async function GET(req, res) {


    // Make a note we are on

    // the api. This goes to the console.

    console.log("in the api page")



    // get the values

    // that were sent across to us.

    const { searchParams } = new URL(req.url)

    const username = searchParams.get('username')

    const pass = searchParams.get('pass')


    console.log(email);

    console.log(pass);






    // database call goes here


    // at the end of the process we need to send something back.

    return Response.json({ "data":"valid" })

}