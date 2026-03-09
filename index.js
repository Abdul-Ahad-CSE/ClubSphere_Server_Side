const express = require('express');
const app = express();
const port = 5001;
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

app.use(cors());
app.use(express.json());
require("dotenv").config();

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@ihsanx.dvc8etz.mongodb.net/?appName=IhsanX`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Define variables globally so routes can see them
let MyClubs;

async function run() {
  try {
    await client.connect();
    const db = client.db("ClubSphere");
    MyClubs = db.collection("clubs"); // Assign the collection to the global variable
    
    console.log("Successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
}
run().catch(console.dir);

// --- ROUTES ---

app.get('/', (req, res) => {
  res.send('ClubSphere Server is running');
});

//find all
app.get("/clubs", async (req, res) => {
  
  try {
    // Check if the collection is initialized
    if (!MyClubs) {
      return res.status(500).send("Databasenot ready yet");
    }
    const result = await MyClubs.find().toArray();
    res.send(result);
   
  } catch (error) {
    res.status(500).send({ message: "Error fetching data" });
  }
});

//find one
app.get("/clubs/:id", async (req, res) => {
  const id = req.params.id;
  const result = await MyClubs.findOne({_id:new ObjectId(id)});
  res.send(result);
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});





/*
Full Explanation of this General code:

https://gemini.google.com/share/c6d868ed9f77

const express = require('express');
const app = express();
const port = 5001;
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

app.use(cors());
app.use(express.json());
require("dotenv").config();

const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@ihsanx.dvc8etz.mongodb.net/?appName=IhsanX`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Define variables globally so routes can see them
let MyClubs;

async function run() {
  try {
    await client.connect();
    const db = client.db("ClubSphere");
    MyClubs = db.collection("clubs"); // Assign the collection to the global variable
    
    console.log("Successfully connected to MongoDB!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
  }
}
run().catch(console.dir);

// --- ROUTES ---

app.get('/', (req, res) => {
  res.send('ClubSphere Server is running');
});

app.get("/clubs", async (req, res) => {
  try {
    // Check if the collection is initialized
    if (!MyClubs) {
      return res.status(500).send("Databasenot ready yet");
    }
    const result = await MyClubs.find().toArray();
    res.send(result);
  } catch (error) {
    res.status(500).send({ message: "Error fetching data" });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


*/








