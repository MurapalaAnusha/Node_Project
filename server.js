const { MongoClient } = require("mongodb");

const url = "mongodb://localhost:27017/myDatabase";
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db("myDatabase"); 
    const collection = db.collection("users");

    // Insert document (this creates DB + collection)
    await collection.insertOne({ name: "Anusha", role: "SDE" });

    console.log("Database & collection created!");
  } finally {
    await client.close();
  }
}
run();