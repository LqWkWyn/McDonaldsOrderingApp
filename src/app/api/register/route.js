import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
const { MongoClient } = require('mongodb');

export async function POST(req) {
  const { username, email, pass, acc_type } = await req.json();

  console.log("registering user", { username, email, acc_type });

  const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  await client.connect();
  const db = client.db('mcdapp');
  const collection = db.collection('login');

  // check if email taken
  const existing = await collection.findOne({ email: email });
  if (existing) {
    await client.close();
    return NextResponse.json({ data: "user_exists" });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(pass, 10);

  await collection.insertOne({
    username: username,
    email: email,
    pass: hashedPassword,
    acc_type: acc_type
  });

  await client.close();
  return NextResponse.json({ data: "registered" });
}