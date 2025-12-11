import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
const { MongoClient } = require('mongodb');

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get('username');
  const pass = searchParams.get('pass');

  console.log("login attempt", { username, pass });

  // connect to db
  const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  await client.connect();
  const db = client.db('mcdapp');
  const collection = db.collection('login');

  // find user
  const user = await collection.findOne({ username: username });
  console.log('Found user =>', user);

  if (!user) {
    await client.close();
    return NextResponse.json({ data: "invalid" });
  }

  // check password
  const passwordMatch = await bcrypt.compare(pass, user.pass);
  console.log('Password match:', passwordMatch);

  if (passwordMatch) {
    console.log("login success, user type:", user.acc_type);
    await client.close();
    return NextResponse.json({ 
      data: "valid", 
      acc_type: user.acc_type,
      email: user.email,
      username: user.username
    });
  } else {
    console.log("password wrong");
    await client.close();
    return NextResponse.json({ data: "invalid" });
  }
}