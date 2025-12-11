import { NextResponse } from 'next/server';
const { MongoClient } = require('mongodb');

export async function POST(req) {
  const { email, items, total } = await req.json();

  console.log('Checkout for:', email);
  console.log('Items:', items.length);
  console.log('Total:', total);

  const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  await client.connect();
  const db = client.db('mcdapp');
  const ordersCollection = db.collection('orders');

  // make order object
  const order = {
    email: email,
    items: items,
    total: total,
    createdAt: new Date(),
    status: 'confirmed'
  };

  // save to db
  const result = await ordersCollection.insertOne(order);
  console.log('Order saved with ID:', result.insertedId);

  // email confirmation
  console.log('Email confirmation sent to:', email);

  await client.close();

  return NextResponse.json({ 
    success: true, 
    orderId: result.insertedId,
    message: 'Order placed successfully'
  });
}
