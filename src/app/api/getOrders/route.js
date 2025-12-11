import { NextResponse } from 'next/server';
const { MongoClient } = require('mongodb');

export async function GET(req) {
  const url = 'mongodb+srv://root:Password3.2.1@cluster0.ncp09um.mongodb.net/?appName=Cluster0';
  const client = new MongoClient(url);

  await client.connect();
  const db = client.db('mcdapp');
  const ordersCollection = db.collection('orders');

  const orders = await ordersCollection.find({}).toArray();
  
  // add up revenue
  let totalRevenue = 0;
  for (let i = 0; i < orders.length; i++) {
    totalRevenue = totalRevenue + orders[i].total;
  }

  console.log('Found orders:', orders.length);
  console.log('Total revenue:', totalRevenue);

  await client.close();

  return NextResponse.json({ 
    orders: orders,
    totalRevenue: totalRevenue
  });
}
